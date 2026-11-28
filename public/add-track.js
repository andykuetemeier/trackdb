import { authReady } from './auth.js';
import { setupSubmissionForm, showSubmissionStatus } from './track-submission.js';

const auth = await authReady;
if (auth) {
  const container = document.querySelector('#track-form-container');
  const status = document.querySelector('#submission-status');

  try {
    await setupSubmissionForm(container, status, auth);
  } catch {
    showSubmissionStatus(status, 'The track form could not be loaded. Reload the page to try again.');
  }
}
