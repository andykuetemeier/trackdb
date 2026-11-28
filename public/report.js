import { authReady } from './auth.js';
import { getFirestoreConnection } from './firebase.js';

const trackStatus = document.querySelector('#report-track-status');
const submissionStatus = document.querySelector('#report-submit-status');
const form = document.querySelector('#track-report-form');
const submit = form.querySelector('button[type="submit"]');
const reasonField = form.elements.namedItem('reason');
const detailsField = form.elements.namedItem('details');

function showStatus(status, message) {
  status.textContent = message;
}

async function initializeReport() {
  const trackId = new URLSearchParams(window.location.search).get('track');
  if (!trackId || !/^[A-Za-z0-9_-]{1,128}$/.test(trackId)) {
    showStatus(trackStatus, 'Choose a track in the directory to report a problem.');
    return;
  }

  showStatus(trackStatus, 'Loading track…');
  try {
    const { database, firestore } = await getFirestoreConnection();
    const track = await firestore.getDoc(firestore.doc(database, 'tracks', trackId));
    if (!track.exists()) {
      showStatus(trackStatus, 'This track could not be found in the directory.');
      return;
    }

    showStatus(trackStatus, track.data().NAME);
    const auth = await authReady;
    if (!auth) return;

    let pendingAttempt;
    let accountUid = auth.currentUser?.uid;
    auth.onAuthStateChanged((user) => {
      if (accountUid === user?.uid) return;
      accountUid = user?.uid;
      pendingAttempt = undefined;
      form.reset();
      showStatus(submissionStatus, '');
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const user = auth.currentUser;
      if (!user || submit.disabled || !form.reportValidity()) return;

      const report = {
        trackId,
        reason: reasonField.value,
        reportedAt: firestore.serverTimestamp(),
        status: 'pending',
      };
      const details = detailsField.value.trim();
      if (details) report.details = details;

      const key = JSON.stringify([user.uid, report.reason, details]);
      if (pendingAttempt?.key !== key) {
        pendingAttempt = { key, ref: firestore.doc(firestore.collection(database, 'trackReports')) };
      }

      submit.disabled = reasonField.disabled = detailsField.disabled = true;
      showStatus(submissionStatus, 'Sending report…');
      try {
        await firestore.setDoc(pendingAttempt.ref, report);
        if (auth.currentUser?.uid === user.uid) {
          pendingAttempt = undefined;
          form.reset();
          showStatus(submissionStatus, 'Report sent for review.');
        }
      } catch {
        if (auth.currentUser?.uid === user.uid) {
          showStatus(submissionStatus, 'Could not confirm the report. Your entries are still in the form.');
        }
      } finally {
        submit.disabled = reasonField.disabled = detailsField.disabled = false;
      }
    });

    form.hidden = false;
  } catch {
    showStatus(trackStatus, 'Could not load this track. Reload the page to try again.');
  }
}

initializeReport();
