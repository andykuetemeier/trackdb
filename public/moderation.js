import { authReady, hasModeratorRole } from './auth.js';
import { getFirestoreConnection } from './firebase.js';

const panel = document.querySelector('#moderation-workspace');
const status = document.querySelector('#moderation-status');
const refresh = document.querySelector('#refresh-queues');
const submissionsList = document.querySelector('#submission-queue');
const reportsList = document.querySelector('#report-queue');
const trackFields = [
  ['NAME', 'Track name'], ['POSTALCODE', 'Postal code'], ['CITY', 'City'],
  ['STREET', 'Street and house number'], ['PLUSCODE', 'Plus Code'], ['TYPE', 'Track type'],
  ['ENVIRONMENT', 'Environment'], ['SURFACE', 'Surface'], ['ORGANISATION', 'Organisation'],
  ['MAIL', 'Public contact email'], ['WEB', 'Website URL'], ['FACEBOOK', 'Facebook URL'],
  ['INSTAGRAM', 'Instagram URL'], ['THREADS', 'Threads URL'], ['WHATSAPP', 'WhatsApp invite URL'],
];
const reportReasons = {
  incorrect: 'Incorrect track information',
  duplicate: 'Duplicate track',
  closed: 'Track is closed',
};

class ReviewConflict extends Error {}

function showStatus(message) {
  status.textContent = message;
}

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function getReviewDetails(proposed, published) {
  const details = document.createElement('details');
  details.append(element('summary', published ? 'Compare changes' : 'Review track details'));

  const list = document.createElement('dl');
  for (const [field, label] of trackFields) {
    if (published ? proposed[field] === published[field] : !proposed[field]) continue;
    list.append(element('dt', label));
    if (published) {
      list.append(element('dd', 'Current: ' + (published[field] ?? '—')));
      list.append(element('dd', 'Proposed: ' + (proposed[field] ?? '—')));
    } else {
      list.append(element('dd', proposed[field]));
    }
  }

  if (list.childElementCount) details.append(list);
  else details.append(element('p', 'The proposal matches the published track.'));
  return details;
}

function appendActions(card, actions, onAction) {
  const group = document.createElement('div');
  group.className = 'account-actions';
  for (const [label, action] of actions) {
    const button = element('button', label);
    button.type = 'button';
    button.addEventListener('click', () => onAction(action, group));
    group.append(button);
  }
  card.append(group);
}

async function approve(ref, published) {
  const { database, firestore } = await getFirestoreConnection();
  const newTrackRef = firestore.doc(firestore.collection(database, 'tracks'));
  await firestore.runTransaction(database, async (transaction) => {
    const data = (await transaction.get(ref)).data();
    if (data?.status !== 'pending') {
      throw new ReviewConflict('This submission has already been reviewed. Refresh the queues.');
    }

    const creating = data.kind === 'create';
    const trackRef = creating ? newTrackRef : firestore.doc(database, 'tracks', data.trackId);
    if (!creating) {
      const current = (await transaction.get(trackRef)).data();
      if (!current || !published || trackFields.some(([field]) => current[field] !== published[field])) {
        throw new ReviewConflict('The published track changed. Refresh the queues and review the proposal again.');
      }
    }

    transaction.set(trackRef, { ...data.proposedTrack, UID: trackRef.id });
    if (creating) {
      transaction.set(firestore.doc(database, 'trackOwnership', trackRef.id), { ownerUid: data.submittedBy });
      transaction.update(ref, { status: 'approved', trackId: trackRef.id });
    } else {
      transaction.update(ref, { status: 'approved' });
    }
  });
}

async function setReviewStatus(ref, newStatus) {
  const { firestore } = await getFirestoreConnection();
  await firestore.updateDoc(ref, { status: newStatus });
}

async function loadPending() {
  const { database, firestore } = await getFirestoreConnection();
  function getQueue(name, dateField) {
    return firestore.getDocs(firestore.query(
      firestore.collection(database, name),
      firestore.where('status', '==', 'pending'),
      firestore.orderBy(dateField),
      firestore.limit(20),
    ));
  }

  const [submissions, reports] = await Promise.all([
    getQueue('trackSubmissions', 'submittedAt'),
    getQueue('trackReports', 'reportedAt'),
  ]);
  const ids = new Set([...submissions.docs, ...reports.docs].map((entry) => entry.data().trackId).filter(Boolean));
  const tracks = await Promise.all([...ids].map(async (id) => {
    const track = await firestore.getDoc(firestore.doc(database, 'tracks', id));
    return [id, track.data()];
  }));
  return { submissions: submissions.docs, reports: reports.docs, tracks: new Map(tracks) };
}

async function initializeModeration() {
  const auth = await authReady;
  if (!auth) return;

  let revision = 0;
  let moderatorUid;
  let busy = false;

  async function runAction(action, group) {
    if (busy || refresh.disabled || !moderatorUid || auth.currentUser?.uid !== moderatorUid) return;

    busy = true;
    const currentRevision = revision;
    const uid = moderatorUid;
    for (const button of group.children) button.disabled = true;
    refresh.disabled = true;
    showStatus('Saving decision…');
    try {
      const message = await action();
      if (currentRevision === revision && auth.currentUser?.uid === uid) await refreshQueues(message);
    } catch (error) {
      if (currentRevision === revision && auth.currentUser?.uid === uid) {
        showStatus(error instanceof ReviewConflict ? error.message : 'Could not save the decision. Refresh the queues and try again.');
      }
    } finally {
      busy = false;
      for (const button of group.children) button.disabled = false;
      if (currentRevision === revision) refresh.disabled = false;
    }
  }

  function renderQueues({ submissions, reports, tracks }) {
    submissionsList.replaceChildren(...submissions.map((entry) => {
      const submission = entry.data();
      const published = tracks.get(submission.trackId);
      const card = element('li', '');
      const type = submission.kind === 'create' ? 'New track: ' : 'Proposed edit: ';
      card.append(element('h3', type + submission.proposedTrack.NAME));
      card.append(getReviewDetails(submission.proposedTrack, published));
      appendActions(card, [
        ['Approve', async () => { await approve(entry.ref, published); return 'Submission approved.'; }],
        ['Reject', async () => { await setReviewStatus(entry.ref, 'rejected'); return 'Submission rejected.'; }],
      ], runAction);
      return card;
    }));
    if (!submissions.length) submissionsList.append(element('li', 'No pending submissions.'));

    reportsList.replaceChildren(...reports.map((entry) => {
      const report = entry.data();
      const track = tracks.get(report.trackId);
      const card = element('li', '');
      card.append(element('h3', track?.NAME ?? 'Track ' + report.trackId));
      card.append(element('p', reportReasons[report.reason]));
      if (report.details) card.append(element('p', report.details));
      appendActions(card, [
        ['Resolve', async () => { await setReviewStatus(entry.ref, 'resolved'); return 'Report resolved.'; }],
        ['Dismiss', async () => { await setReviewStatus(entry.ref, 'dismissed'); return 'Report dismissed.'; }],
      ], runAction);
      return card;
    }));
    if (!reports.length) reportsList.append(element('li', 'No pending reports.'));
  }

  async function refreshQueues(message = '') {
    const currentRevision = revision;
    const uid = moderatorUid;
    if (!uid) return;

    refresh.disabled = true;
    showStatus('Loading moderation queues…');
    try {
      const queues = await loadPending();
      if (currentRevision === revision && auth.currentUser?.uid === uid) {
        renderQueues(queues);
        showStatus(message);
      }
    } catch {
      if (currentRevision === revision && auth.currentUser?.uid === uid) {
        showStatus((message ? message + ' ' : '') + 'Could not load the queues. Try refreshing.');
      }
    } finally {
      if (currentRevision === revision) refresh.disabled = false;
    }
  }

  refresh.addEventListener('click', () => refreshQueues());
  auth.onIdTokenChanged(async (user) => {
    const currentRevision = ++revision;
    moderatorUid = undefined;
    panel.hidden = true;
    submissionsList.replaceChildren();
    reportsList.replaceChildren();
    showStatus(user ? 'Checking moderation access…' : '');
    if (!user) return;

    const allowed = await hasModeratorRole(user);
    if (currentRevision !== revision || auth.currentUser?.uid !== user.uid) return;
    if (!allowed) {
      showStatus('Moderation requires a moderator account.');
      return;
    }

    moderatorUid = user.uid;
    panel.hidden = false;
    await refreshQueues();
  });
}

initializeModeration();
