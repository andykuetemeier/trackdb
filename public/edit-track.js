import { authReady } from './auth.js';
import { getFirestoreConnection } from './firebase.js';
import { setupSubmissionForm, showSubmissionStatus } from './track-submission.js';

const formContainer = document.querySelector('#track-form-container');
const selection = document.querySelector('#editable-track');
const selectionControl = document.querySelector('#editable-track-control');
const tracksStatus = document.querySelector('#editable-tracks-status');
const submissionStatus = document.querySelector('#submission-status');
let tracksById = new Map();

async function loadEditableTracks(userId) {
  const { database, firestore } = await getFirestoreConnection();
  const ownership = await firestore.getDocs(firestore.query(
    firestore.collection(database, 'trackOwnership'),
    firestore.where('ownerUid', '==', userId),
  ));
  const snapshots = await Promise.all(ownership.docs.map(({ id }) => (
    firestore.getDoc(firestore.doc(database, 'tracks', id))
  )));
  return snapshots
    .filter((snapshot) => snapshot.exists())
    .map((snapshot) => ({ id: snapshot.id, data: snapshot.data() }))
    .sort((a, b) => a.data.POSTALCODE.localeCompare(b.data.POSTALCODE)
      || a.data.NAME.localeCompare(b.data.NAME));
}

async function initializeEdit() {
  const auth = await authReady;
  if (!auth) return;

  const selectedTrack = () => tracksById.get(selection.value);
  let resetForm;
  try {
    resetForm = await setupSubmissionForm(formContainer, submissionStatus, auth, selectedTrack);
  } catch {
    showSubmissionStatus(tracksStatus, 'The track form could not be loaded. Reload the page to try again.');
    return;
  }

  selection.addEventListener('change', () => {
    const track = selectedTrack();
    resetForm(track?.data);
    formContainer.hidden = !track;
  });

  let revision = 0;
  auth.onAuthStateChanged(async (user) => {
    const currentRevision = ++revision;
    const isCurrent = () => currentRevision === revision && auth.currentUser?.uid === user?.uid;
    tracksById = new Map();
    selection.replaceChildren(new Option('Choose a track', ''));
    selectionControl.hidden = true;
    formContainer.hidden = true;
    resetForm();
    showSubmissionStatus(tracksStatus, user ? 'Loading your tracks…' : '');
    if (!user) return;

    try {
      const tracks = await loadEditableTracks(user.uid);
      if (!isCurrent()) return;
      tracksById = new Map(tracks.map((track) => [track.id, track]));
      for (const { id, data } of tracks) {
        selection.add(new Option(`${data.POSTALCODE} ${data.CITY} · ${data.NAME}`, id));
      }
      selectionControl.hidden = tracks.length === 0;
      showSubmissionStatus(tracksStatus, tracks.length ? '' : 'No tracks are assigned to your account.');
    } catch {
      if (isCurrent()) {
        showSubmissionStatus(tracksStatus, 'Your tracks could not be loaded. Reload the page to try again.');
      }
    }
  });
}

initializeEdit();
