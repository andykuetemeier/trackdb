import { getFirestoreConnection } from './firebase.js';

export function showSubmissionStatus(status, message) {
  status.textContent = message;
}

function getProposedTrack(form, fields) {
  const proposedTrack = {};
  for (const field of fields) {
    const value = field.value.trim();
    if (!value && field.required) {
      field.setCustomValidity('Complete this field.');
    } else if (field.type === 'url' && value) {
      const url = URL.parse(value);
      if (!/^https?:\/\/[^\s/]+[^\s]*$/.test(value) || !url?.hostname || url.username || url.password) {
        field.setCustomValidity('Enter a complete URL starting with https:// or http://.');
      }
    }
    if (value) proposedTrack[field.name] = value;
  }
  return form.reportValidity() ? proposedTrack : null;
}

export async function setupSubmissionForm(container, status, auth, getTrack) {
  const response = await fetch('/track-form.html');
  if (!response.ok) throw new Error('Track form is unavailable.');

  const fragment = new DOMParser().parseFromString(await response.text(), 'text/html');
  const form = fragment.querySelector('#track-form-template')?.content.querySelector('#track-submission-form');
  if (!form) throw new Error('Track form is missing.');

  const submitButton = form.querySelector('button[type="submit"]');
  const fieldsets = form.querySelectorAll('fieldset');
  const fields = [...form.querySelectorAll('input[name], select[name]')];
  let pendingAttempt;
  let revision = 0;

  function resetForm(track = {}) {
    revision += 1;
    pendingAttempt = undefined;
    form.reset();
    for (const field of fields) {
      field.value = track[field.name] ?? '';
      field.setCustomValidity('');
    }
    showSubmissionStatus(status, '');
  }

  function setSubmitting(submitting) {
    form.setAttribute('aria-busy', String(submitting));
    submitButton.disabled = submitting;
    for (const fieldset of fieldsets) fieldset.disabled = submitting;
  }

  async function saveSubmission(user, proposedTrack, target) {
    const { database, firestore } = await getFirestoreConnection();
    const key = JSON.stringify([user.uid, target?.id, proposedTrack]);
    if (pendingAttempt?.key !== key) {
      pendingAttempt = { key, reference: firestore.doc(firestore.collection(database, 'trackSubmissions')) };
    }

    // Keep the same document ID when retrying the same proposal.
    const { reference } = pendingAttempt;
    const submission = {
      kind: target ? 'update' : 'create',
      submittedBy: user.uid,
      submittedAt: firestore.serverTimestamp(),
      proposedTrack,
      status: 'pending',
    };
    if (target) submission.trackId = target.id;

    try {
      await firestore.setDoc(reference, submission);
    } catch (error) {
      const saved = await firestore.getDoc(reference).catch(() => null);
      if (saved?.data()?.submittedBy !== user.uid) throw error;
    }
  }

  let accountUid = auth.currentUser?.uid;
  auth.onAuthStateChanged((user) => {
    if (accountUid !== user?.uid) {
      accountUid = user?.uid;
      resetForm();
    }
  });

  form.addEventListener('input', (event) => {
    event.target.setCustomValidity('');
  });
  form.addEventListener('invalid', (event) => {
    const details = event.target.closest('details');
    if (details) details.open = true;
  }, true);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const user = auth.currentUser;
    const target = getTrack?.();
    if (submitButton.disabled || !user || (getTrack && !target)) return;

    const proposedTrack = getProposedTrack(form, fields);
    if (!proposedTrack) return;

    if (target && fields.every(({ name }) => (proposedTrack[name] ?? '') === (target.data[name] ?? '').trim())) {
      showSubmissionStatus(status, 'Make a change before submitting a proposal.');
      return;
    }

    const currentRevision = revision;
    const isCurrent = () => revision === currentRevision && auth.currentUser?.uid === user.uid;
    setSubmitting(true);
    showSubmissionStatus(status, 'Submitting for review…');
    try {
      await saveSubmission(user, proposedTrack, target);
      if (isCurrent()) {
        resetForm(target?.data);
        showSubmissionStatus(status, target ? 'Changes submitted for review.' : 'Track submitted for review.');
      }
    } catch {
      if (isCurrent()) {
        showSubmissionStatus(status, 'Could not submit. Your entries are still in the form. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  });

  submitButton.disabled = false;
  container.append(form);
  return resetForm;
}
