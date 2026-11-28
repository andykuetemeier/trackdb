import { authReady, hasAdminRole } from './auth.js';
import { getFirestoreConnection } from './firebase.js';

const panel = document.querySelector('#admin-workspace');
const status = document.querySelector('#admin-status');
const trackControl = document.querySelector('#admin-track-control');
const trackSelection = document.querySelector('#admin-track');
const loadMore = document.querySelector('#admin-load-more');
const form = document.querySelector('#admin-ownership-form');
const ownerStatus = document.querySelector('#admin-owner-status');
const ownerUidField = form.elements.namedItem('ownerUid');
const save = document.querySelector('#admin-save');
const revoke = document.querySelector('#admin-revoke');
const pageSize = 25;

class OwnershipConflict extends Error {}

function showStatus(target, message) {
  target.textContent = message;
}

async function initializeAdmin() {
  const auth = await authReady;
  if (!auth) return;

  let adminUid;
  let sessionRevision = 0;
  let selectionRevision = 0;
  let cursor;
  let currentOwnerUid;
  let readyToEdit = false;
  let isSaving = false;

  function updateOwnershipControls() {
    ownerUidField.disabled = save.disabled = !readyToEdit || isSaving;
    revoke.disabled = !readyToEdit || isSaving || !currentOwnerUid;
  }

  async function loadTracks() {
    const revision = sessionRevision;
    const uid = adminUid;
    const isCurrent = () => adminUid === uid && auth.currentUser?.uid === uid && sessionRevision === revision;
    if (!uid) return;

    loadMore.disabled = true;
    showStatus(status, 'Loading published tracks…');
    try {
      const { database, firestore } = await getFirestoreConnection();
      const constraints = [firestore.orderBy('POSTALCODE')];
      if (cursor) constraints.push(firestore.startAfter(cursor));
      constraints.push(firestore.limit(pageSize));

      const page = await firestore.getDocs(firestore.query(
        firestore.collection(database, 'tracks'),
        ...constraints,
      ));
      if (!isCurrent()) return;

      for (const entry of page.docs) {
        const track = entry.data();
        trackSelection.add(new Option(`${track.POSTALCODE} ${track.CITY} · ${track.NAME}`, entry.id));
      }
      cursor = page.docs.at(-1) ?? cursor;
      trackControl.hidden = !cursor;
      loadMore.hidden = page.size < pageSize;
      showStatus(status, cursor ? '' : 'There are no published tracks.');
    } catch {
      if (isCurrent()) {
        loadMore.hidden = false;
        showStatus(status, 'Could not load the tracks. Try again.');
      }
    } finally {
      if (isCurrent()) loadMore.disabled = false;
    }
  }

  async function loadOwner(message) {
    const revision = ++selectionRevision;
    const trackId = trackSelection.value;
    const uid = adminUid;
    const isCurrent = () => selectionRevision === revision && adminUid === uid && auth.currentUser?.uid === uid;

    readyToEdit = false;
    currentOwnerUid = undefined;
    ownerUidField.value = '';
    ownerUidField.setCustomValidity('');
    form.hidden = true;
    updateOwnershipControls();
    showStatus(ownerStatus, trackId ? 'Loading edit access…' : '');
    if (!trackId || !uid) return;

    try {
      const { database, firestore } = await getFirestoreConnection();
      const snapshot = await firestore.getDoc(firestore.doc(database, 'trackOwnership', trackId));
      if (!isCurrent()) return;

      currentOwnerUid = snapshot.data()?.ownerUid;
      ownerUidField.value = currentOwnerUid ?? '';
      readyToEdit = true;
      form.hidden = false;
      updateOwnershipControls();
      showStatus(ownerStatus, message ?? (currentOwnerUid ? 'An account has edit access.' : 'No account has edit access.'));
    } catch {
      if (isCurrent()) showStatus(ownerStatus, 'Could not load edit access. Select the track again.');
    }
  }

  async function changeOwner(newOwnerUid) {
    const uid = adminUid;
    const trackId = trackSelection.value;
    const expectedOwner = currentOwnerUid;
    const revision = selectionRevision;
    const isCurrent = () => adminUid === uid && auth.currentUser?.uid === uid && selectionRevision === revision;
    if (!uid || !trackId || auth.currentUser?.uid !== uid || !readyToEdit || isSaving) return;
    if (newOwnerUid === expectedOwner) {
      showStatus(ownerStatus, 'The edit access is already up to date.');
      return;
    }

    isSaving = true;
    updateOwnershipControls();
    showStatus(ownerStatus, newOwnerUid ? 'Saving edit access…' : 'Revoking edit access…');
    try {
      const { database, firestore } = await getFirestoreConnection();
      const reference = firestore.doc(database, 'trackOwnership', trackId);
      await firestore.runTransaction(database, async (transaction) => {
        const current = (await transaction.get(reference)).data()?.ownerUid;
        if (current !== expectedOwner) throw new OwnershipConflict();
        if (newOwnerUid) transaction.set(reference, { ownerUid: newOwnerUid });
        else transaction.delete(reference);
      });

      if (isCurrent()) {
        currentOwnerUid = newOwnerUid;
        ownerUidField.value = newOwnerUid ?? '';
        showStatus(ownerStatus, newOwnerUid ? 'Edit access saved.' : 'Edit access revoked.');
      }
    } catch (error) {
      if (isCurrent()) {
        if (error instanceof OwnershipConflict) {
          await loadOwner('Edit access changed in the meantime. Review the current assignment.');
        } else {
          showStatus(ownerStatus, 'Could not update edit access. Please try again.');
        }
      }
    } finally {
      isSaving = false;
      updateOwnershipControls();
    }
  }

  loadMore.addEventListener('click', loadTracks);
  trackSelection.addEventListener('change', () => loadOwner());
  ownerUidField.addEventListener('input', () => ownerUidField.setCustomValidity(''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const uid = ownerUidField.value.trim();
    if (!uid) {
      ownerUidField.setCustomValidity('Enter a Firebase Authentication user UID.');
      ownerUidField.reportValidity();
      return;
    }
    changeOwner(uid);
  });
  revoke.addEventListener('click', () => changeOwner(undefined));

  auth.onIdTokenChanged(async (user) => {
    const revision = ++sessionRevision;
    adminUid = undefined;
    panel.hidden = true;
    cursor = undefined;
    trackSelection.replaceChildren(new Option('Choose a track', ''));
    trackControl.hidden = true;
    loadMore.hidden = true;
    loadOwner();
    showStatus(status, user ? 'Checking administration access…' : '');
    if (!user) return;

    const allowed = await hasAdminRole(user);
    if (revision !== sessionRevision || auth.currentUser?.uid !== user.uid) return;
    if (!allowed) {
      showStatus(status, 'Administration requires an administrator account.');
      return;
    }

    adminUid = user.uid;
    panel.hidden = false;
    await loadTracks();
  });
}

initializeAdmin();
