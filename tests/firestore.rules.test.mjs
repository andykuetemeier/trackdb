import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, beforeEach, test } from 'node:test';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  setLogLevel,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

const projectId = 'demo-trackdb-rules';
const trackId = 'existing-track';
const track = {
  PLUSCODE: '6V7C+9P',
  POSTALCODE: '01234',
  CITY: 'Example City',
  NAME: 'Example Raceway',
  TYPE: 'Offroad',
  ENVIRONMENT: 'Outdoor',
  SURFACE: 'Clay',
  ORGANISATION: 'Example RC Club',
  MAIL: 'contact@example.org',
};
const pendingReport = {
  trackId,
  reason: 'closed',
  reportedAt: Timestamp.fromMillis(0),
  status: 'pending',
};

let environment;

const guest = () => environment.unauthenticatedContext().firestore();
const user = (uid, claims) => environment.authenticatedContext(uid, claims).firestore();
const moderator = () => user('moderator', { moderator: true });
const admin = () => user('admin', { admin: true });

function pendingSubmission(overrides = {}) {
  return {
    kind: 'create',
    submittedBy: 'owner',
    submittedAt: serverTimestamp(),
    proposedTrack: track,
    status: 'pending',
    ...overrides,
  };
}

before(async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, 'Run with npm run test:rules.');
  setLogLevel('silent');
  environment = await initializeTestEnvironment({
    projectId,
    firestore: { rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8') },
  });
});

beforeEach(async () => {
  await environment.clearFirestore();
  await environment.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    const batch = writeBatch(db);
    batch.set(doc(db, 'tracks', trackId), { ...track, UID: trackId });
    batch.set(doc(db, 'trackOwnership', trackId), { ownerUid: 'owner' });
    batch.set(doc(db, 'trackSubmissions', 'existing-submission'), pendingSubmission({
      submittedAt: Timestamp.fromMillis(0),
    }));
    batch.set(doc(db, 'trackReports', 'existing-report'), pendingReport);
    await batch.commit();
  });
});

after(async () => {
  await environment?.cleanup();
});

test('guests can read published tracks and query the sorted directory', async () => {
  const db = guest();
  const entry = await assertSucceeds(getDoc(doc(db, 'tracks', trackId)));
  assert.equal(entry.data().POSTALCODE, '01234');

  const directory = collection(db, 'tracks');
  const entries = await assertSucceeds(getDocs(query(directory, orderBy('POSTALCODE'))));
  assert.equal(entries.size, 1);

  const filtered = await assertSucceeds(getDocs(query(
    directory,
    where('TYPE', '==', 'Offroad'),
    where('ENVIRONMENT', '==', 'Outdoor'),
    where('SURFACE', '==', 'Clay'),
    orderBy('POSTALCODE'),
  )));
  assert.equal(filtered.size, 1);
});

test('guests cannot read or list ownership records, submissions, or reports', async () => {
  const db = guest();
  for (const [collectionName, id] of [
    ['trackOwnership', trackId],
    ['trackSubmissions', 'existing-submission'],
    ['trackReports', 'existing-report'],
  ]) {
    await assertFails(getDoc(doc(db, collectionName, id)));
    await assertFails(getDocs(collection(db, collectionName)));
  }
});

test('owners can query their ownership record but cannot assign edit rights', async () => {
  const owner = user('owner');
  const other = user('other');
  const records = collection(owner, 'trackOwnership');
  await assertSucceeds(getDoc(doc(records, trackId)));
  const own = await assertSucceeds(getDocs(query(records, where('ownerUid', '==', 'owner'))));
  assert.equal(own.size, 1);
  await assertFails(getDocs(records));
  await assertFails(getDoc(doc(other, 'trackOwnership', trackId)));
  await assertFails(updateDoc(doc(records, trackId), { ownerUid: 'other' }));
  await assertFails(setDoc(doc(other, 'trackOwnership', 'new-track'), { ownerUid: 'other' }));
  await assertFails(setDoc(doc(moderator(), 'trackOwnership', 'missing-track'), { ownerUid: 'other' }));
});

test('only a moderator with a boolean claim can publish a valid track', async () => {
  const id = 'new-track';
  const data = { ...track, UID: id, WEB: 'https://example.org/' };
  await assertFails(setDoc(doc(guest(), 'tracks', id), data));
  await assertFails(setDoc(doc(user('owner'), 'tracks', id), data));
  await assertFails(setDoc(doc(user('user', { moderator: 'true' }), 'tracks', id), data));
  await assertFails(setDoc(doc(moderator(), 'tracks', id), { ...data, UID: 'wrong-id' }));
  await assertSucceeds(setDoc(doc(moderator(), 'tracks', id), data));
  await assertFails(updateDoc(doc(user('owner'), 'tracks', trackId), { NAME: 'Changed title' }));
});

test('admins can grant, transfer, and revoke edit access for published tracks', async () => {
  const id = 'unassigned-track';
  await assertSucceeds(setDoc(doc(moderator(), 'tracks', id), { ...track, UID: id }));
  const ref = doc(admin(), 'trackOwnership', id);
  const unassigned = await assertSucceeds(getDoc(ref));
  assert.equal(unassigned.exists(), false);

  await assertFails(setDoc(doc(admin(), 'trackOwnership', 'missing-track'), { ownerUid: 'owner' }));
  await assertFails(setDoc(ref, { ownerUid: '' }));
  await assertFails(setDoc(ref, { ownerUid: 'owner', admin: true }));
  await assertSucceeds(setDoc(ref, { ownerUid: 'owner' }));
  await assertSucceeds(updateDoc(ref, { ownerUid: 'other' }));

  const proposal = pendingSubmission({ kind: 'update', trackId: id });
  await assertFails(setDoc(doc(user('owner'), 'trackSubmissions', 'owner-change'), proposal));
  const other = user('other');
  await assertSucceeds(setDoc(doc(other, 'trackSubmissions', 'other-change'), { ...proposal, submittedBy: 'other' }));
  await assertSucceeds(deleteDoc(ref));
  await assertFails(setDoc(doc(other, 'trackSubmissions', 'revoked-change'), { ...proposal, submittedBy: 'other' }));
  const published = await assertSucceeds(getDoc(doc(guest(), 'tracks', id)));
  assert.equal(published.data().UID, id);
});

test('moderator and administrator permissions stay separate', async () => {
  const id = 'unassigned-track';
  const mod = moderator();
  await assertSucceeds(setDoc(doc(mod, 'tracks', id), { ...track, UID: id }));
  await assertFails(setDoc(doc(mod, 'trackOwnership', id), { ownerUid: 'owner' }));
  const ownership = doc(mod, 'trackOwnership', trackId);
  await assertFails(updateDoc(ownership, { ownerUid: 'other' }));
  await assertFails(deleteDoc(ownership));

  const falseClaim = user('claimed-admin', { admin: 'true' });
  await assertFails(updateDoc(doc(falseClaim, 'trackOwnership', trackId), { ownerUid: 'other' }));

  const administrator = admin();
  await assertFails(getDocs(collection(administrator, 'trackSubmissions')));
  await assertFails(getDocs(collection(administrator, 'trackReports')));
  await assertFails(updateDoc(doc(administrator, 'tracks', trackId), { NAME: 'Changed title' }));
});

test('public track updates preserve required fields, identity, and types', async () => {
  const ref = doc(moderator(), 'tracks', trackId);
  for (const changes of [
    { MAIL: deleteField() },
    { MAIL: 'not-an-email' },
    { UID: 'wrong-id' },
    { POSTALCODE: 1234 },
    { NAME: 'x'.repeat(161) },
    { NAME: ' ' },
    { SURFACE: 'Lehm' },
    { WEB: 'mailto:contact@example.org' },
    { ownerUid: 'owner' },
  ]) {
    await assertFails(updateDoc(ref, changes));
  }
  await assertSucceeds(updateDoc(ref, { NAME: 'Updated Raceway', SURFACE: 'Artificial turf' }));
  await assertFails(deleteDoc(ref));
});

test('signed-in users can submit a new track with the server timestamp', async () => {
  const ref = doc(user('owner'), 'trackSubmissions', 'new-submission');
  await assertSucceeds(setDoc(ref, pendingSubmission()));
  const saved = await assertSucceeds(getDoc(ref));
  assert.equal(saved.data().status, 'pending');
  assert.ok(saved.data().submittedAt instanceof Timestamp);
});

test('submission creation checks identity, status, time, and the proposed track schema', async () => {
  const id = 'new-submission';
  const ref = doc(user('owner'), 'trackSubmissions', id);
  for (const overrides of [
    { submittedBy: 'other' },
    { submittedAt: Timestamp.fromMillis(0) },
    { status: 'approved', trackId },
    { trackId },
    { proposedTrack: { ...track, UID: trackId } },
    { proposedTrack: { ...track, MAIL: 42 } },
    { proposedTrack: { ...track, WHATSAPP: 'https://example.org/' + 'x'.repeat(2048) } },
    { proposedTrack: { ...track, SURFACE: ['Clay'] } },
  ]) {
    await assertFails(setDoc(ref, pendingSubmission(overrides)));
  }
  await assertFails(setDoc(doc(guest(), 'trackSubmissions', id), pendingSubmission()));
  const anonymous = user('owner', { firebase: { sign_in_provider: 'anonymous' } });
  await assertFails(setDoc(doc(anonymous, 'trackSubmissions', id), pendingSubmission()));
});

test('only the account with edit rights can propose a change to an existing track', async () => {
  const proposal = pendingSubmission({ kind: 'update', trackId });
  await assertSucceeds(setDoc(doc(user('owner'), 'trackSubmissions', 'change'), proposal));
  await assertFails(setDoc(doc(user('other'), 'trackSubmissions', 'other-change'), {
    ...proposal,
    submittedBy: 'other',
  }));
  await assertFails(setDoc(doc(user('owner'), 'trackSubmissions', 'missing-change'), {
    ...proposal,
    trackId: 'missing-track',
  }));
});

test('submitters can query their own proposals and moderators can query the queue', async () => {
  const records = collection(user('owner'), 'trackSubmissions');
  const own = await assertSucceeds(getDocs(query(records, where('submittedBy', '==', 'owner'))));
  assert.equal(own.size, 1);
  await assertFails(getDocs(records));
  await assertFails(getDoc(doc(user('other'), 'trackSubmissions', 'existing-submission')));
  await assertFails(updateDoc(doc(records, 'existing-submission'), { status: 'rejected' }));

  const queue = await assertSucceeds(getDocs(query(
    collection(moderator(), 'trackSubmissions'),
    where('status', '==', 'pending'),
    orderBy('submittedAt'),
  )));
  assert.equal(queue.size, 1);
});

test('new-track approval requires matching data and edit rights in the same batch', async () => {
  const db = moderator();
  const id = 'new-track';
  const submission = doc(db, 'trackSubmissions', 'existing-submission');
  const published = doc(db, 'tracks', id);
  const ownership = doc(db, 'trackOwnership', id);

  await assertFails(updateDoc(submission, { status: 'approved', trackId: id }));
  const mismatched = writeBatch(db);
  mismatched.set(published, { ...track, UID: id, NAME: 'Mismatched Name' });
  mismatched.set(ownership, { ownerUid: 'owner' });
  mismatched.update(submission, { status: 'approved', trackId: id });
  await assertFails(mismatched.commit());

  const wrongOwner = writeBatch(db);
  wrongOwner.set(published, { ...track, UID: id });
  wrongOwner.set(ownership, { ownerUid: 'other' });
  wrongOwner.update(submission, { status: 'approved', trackId: id });
  await assertFails(wrongOwner.commit());

  const approved = writeBatch(db);
  approved.set(published, { ...track, UID: id });
  approved.set(ownership, { ownerUid: 'owner' });
  approved.update(submission, { status: 'approved', trackId: id });
  await assertSucceeds(approved.commit());
  assert.equal((await getDoc(submission)).data().status, 'approved');
  assert.equal((await getDoc(doc(guest(), 'tracks', id))).data().UID, id);
  await assertFails(updateDoc(submission, { status: 'rejected' }));
});

test('an edit approval publishes precisely the proposed change to the existing track', async () => {
  const proposedTrack = { ...track, NAME: 'Updated Raceway' };
  await assertSucceeds(setDoc(doc(user('owner'), 'trackSubmissions', 'change'), pendingSubmission({
    kind: 'update',
    trackId,
    proposedTrack,
  })));
  const db = moderator();
  const submission = doc(db, 'trackSubmissions', 'change');
  await assertFails(updateDoc(submission, { status: 'approved' }));
  const batch = writeBatch(db);
  batch.set(doc(db, 'tracks', trackId), { ...proposedTrack, UID: trackId });
  batch.update(submission, { status: 'approved' });
  await assertSucceeds(batch.commit());
});

test('a moderator can reject pending proposals without changing submitted fields', async () => {
  const ref = doc(moderator(), 'trackSubmissions', 'existing-submission');
  await assertFails(updateDoc(ref, { status: 'rejected', submittedBy: 'other' }));
  await assertFails(updateDoc(ref, { status: 'rejected', submittedAt: serverTimestamp() }));
  await assertFails(updateDoc(ref, { status: 'rejected', proposedTrack: { ...track, NAME: 'changed' } }));
  await assertSucceeds(updateDoc(ref, { status: 'rejected' }));
  await assertFails(updateDoc(ref, { status: 'pending' }));
});

test('only signed-in users can submit a valid report about a published track', async () => {
  const data = { ...pendingReport, reportedAt: serverTimestamp(), details: 'The track is closed.' };
  const ref = doc(user('owner'), 'trackReports', 'report');
  await assertFails(setDoc(doc(guest(), 'trackReports', 'report'), data));
  const anonymous = user('anonymous', { firebase: { sign_in_provider: 'anonymous' } });
  await assertFails(setDoc(doc(anonymous, 'trackReports', 'report'), data));
  for (const changes of [
    { trackId: 'missing-track' },
    { trackId: 'tracks/other' },
    { status: 'resolved' },
    { reportedAt: Timestamp.fromMillis(0) },
    { reason: 'other' },
    { details: 'x'.repeat(1501) },
    { reportedBy: 'another-user' },
  ]) {
    await assertFails(setDoc(ref, { ...data, ...changes }));
  }
  await assertSucceeds(setDoc(ref, data));
  await assertFails(getDoc(ref));
});

test('moderation can read reports and close them without changing the report fields', async () => {
  const db = moderator();
  const records = collection(db, 'trackReports');
  const queue = await assertSucceeds(getDocs(query(
    records,
    where('status', '==', 'pending'),
    orderBy('reportedAt'),
  )));
  assert.equal(queue.size, 1);
  const ref = doc(records, 'existing-report');
  await assertFails(updateDoc(doc(user('owner'), 'trackReports', 'existing-report'), {
    status: 'resolved',
  }));
  await assertFails(updateDoc(ref, { status: 'resolved', reason: 'duplicate' }));
  await assertSucceeds(updateDoc(ref, { status: 'resolved' }));
  await assertFails(updateDoc(ref, { status: 'pending' }));
});

test('unspecified paths stay closed even for moderators', async () => {
  const db = moderator();
  await assertFails(getDoc(doc(db, 'users', 'owner')));
  await assertFails(setDoc(doc(db, 'users', 'owner'), { moderator: true }));
  await assertFails(getDocs(collection(db, 'tracks', trackId, 'notes')));
});
