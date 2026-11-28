export const sdkPath = 'https://www.gstatic.com/firebasejs/13.4.0';
const emulatorProjectId = 'demo-trackdb-dev';
export const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

async function getFirebaseConfig() {
  if (isLocal) {
    return {
      projectId: emulatorProjectId,
      apiKey: 'demo-trackdb-dev',
      authDomain: 'localhost',
    };
  }

  const response = await fetch('/__/firebase/init.json');
  if (!response.ok) {
    throw new Error('Firebase Hosting configuration is unavailable.');
  }
  const config = await response.json();
  if (config.projectId === 'trackdb-app' && window.location.hostname === 'trackdb.org') {
    return { ...config, authDomain: 'trackdb.org' };
  }
  return config;
}

async function initializeFirebase() {
  const [{ initializeApp }, config] = await Promise.all([
    import(`${sdkPath}/firebase-app.js`),
    getFirebaseConfig(),
  ]);
  return initializeApp(config);
}

export const firebaseApp = initializeFirebase();

let firestoreConnection;

async function connectFirestore() {
  const [app, firestore] = await Promise.all([
    firebaseApp,
    import(`${sdkPath}/firebase-firestore-lite.js`),
  ]);
  const database = firestore.getFirestore(app);
  if (isLocal) {
    firestore.connectFirestoreEmulator(database, '127.0.0.1', 8080);
  }
  return { database, firestore };
}

export function getFirestoreConnection() {
  firestoreConnection ??= connectFirestore();
  return firestoreConnection;
}
