import { getFirestoreConnection } from './firebase.js';

/**
 * @typedef {object} Track
 * @property {string} UID
 * @property {string} PLUSCODE
 * @property {string} POSTALCODE
 * @property {string} [STREET]
 * @property {string} CITY
 * @property {string} NAME
 * @property {'Onroad' | 'Offroad'} TYPE
 * @property {'Indoor' | 'Outdoor'} ENVIRONMENT
 * @property {'Asphalt' | 'Carpet' | 'Artificial turf' | 'Clay'} SURFACE
 * @property {string} ORGANISATION
 * @property {string} [WEB]
 * @property {string} MAIL
 * @property {string} [FACEBOOK]
 * @property {string} [INSTAGRAM]
 * @property {string} [THREADS]
 * @property {string} [WHATSAPP]
 */

async function loadTracks() {
  const { database, firestore } = await getFirestoreConnection();
  const snapshot = await firestore.getDocs(firestore.query(
    firestore.collection(database, 'tracks'),
    firestore.orderBy('POSTALCODE'),
  ));
  return snapshot.docs.map((document) => /** @type {Track} */ (document.data()));
}

/** @type {Promise<Track[]>} */
export const trackData = loadTracks();
