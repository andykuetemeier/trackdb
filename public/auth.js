import { firebaseApp, isLocal, sdkPath } from './firebase.js';

const status = document.querySelector('#auth-status');
const signedOut = document.querySelector('#signed-out');
const signedIn = document.querySelector('#signed-in');
const accountName = document.querySelector('#account-name');
const accountSummary = accountName.parentElement;
const form = document.querySelector('#email-auth-form');
const email = form.elements.namedItem('email');
const password = form.elements.namedItem('password');
const emailSubmit = document.querySelector('#email-auth-submit');
const emailMode = document.querySelector('#email-auth-mode');
const resetPassword = document.querySelector('#reset-password');
const googleSignIn = document.querySelector('#google-sign-in');
const signOut = document.querySelector('#sign-out');
const roleLinks = [
  ['moderator', document.querySelector('#moderation-link')],
  ['admin', document.querySelector('#admin-link')],
].filter(([, link]) => link);
const buttons = [emailSubmit, emailMode, resetPassword, googleSignIn, signOut];

let creatingAccount = false;
let actionOrigin;

function showStatus(message) {
  status.textContent = message;
}

function showEmailMode(create) {
  creatingAccount = create;
  emailSubmit.textContent = create ? 'Create account' : 'Sign in';
  emailMode.textContent = create ? 'Back to sign in' : 'Create an account';
  password.autocomplete = create ? 'new-password' : 'current-password';
  password.value = '';
  resetPassword.hidden = create;
}

async function getRoleClaims(user) {
  if (!user) return {};
  const token = await user.getIdTokenResult().catch(() => null);
  return token?.claims ?? {};
}

export async function hasModeratorRole(user) {
  return (await getRoleClaims(user)).moderator === true;
}

export async function hasAdminRole(user) {
  return (await getRoleClaims(user)).admin === true;
}

function errorMessage(error, fallback) {
  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Check your email address and password.';
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return 'Choose a stronger password.';
    case 'auth/email-already-in-use':
    case 'auth/account-exists-with-different-credential':
      return 'Try signing in with the method you used to create your account.';
    case 'auth/popup-blocked':
      return 'Allow pop-ups for this site to continue with Google.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in was cancelled.';
    case 'auth/network-request-failed':
      return 'Could not reach sign-in. Please try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    default:
      return fallback;
  }
}

async function runAuthAction(action, progress, fallback) {
  actionOrigin = document.activeElement;
  showStatus(progress);
  for (const button of buttons) button.disabled = true;
  try {
    showStatus((await action()) ?? '');
  } catch (error) {
    showStatus(errorMessage(error, fallback));
  } finally {
    for (const button of buttons) button.disabled = false;
    if (actionOrigin && document.activeElement === document.body && !actionOrigin.closest('[hidden]')) {
      actionOrigin.focus();
    }
    actionOrigin = undefined;
  }
}

async function initializeAuth() {
  showStatus('Loading sign-in…');
  try {
    const [app, sdk] = await Promise.all([firebaseApp, import(`${sdkPath}/firebase-auth.js`)]);
    const auth = sdk.initializeAuth(app, {
      persistence: [sdk.browserSessionPersistence, sdk.inMemoryPersistence],
      popupRedirectResolver: sdk.browserPopupRedirectResolver,
    });
    if (isLocal) {
      sdk.connectAuthEmulator(auth, 'http://127.0.0.1:9099');
    }
    await auth.authStateReady();
    sdk.onAuthStateChanged(auth, (user) => {
      const active = document.activeElement;
      const outgoingPanel = user ? signedOut : signedIn;
      const moveFocus = outgoingPanel.contains(active === document.body ? actionOrigin : active);
      signedOut.hidden = Boolean(user);
      signedIn.hidden = !user;
      accountName.textContent = user?.email || user?.displayName || '';
      if (user) {
        form.reset();
        showEmailMode(false);
      }
      if (moveFocus) (user ? accountSummary : email).focus();
    });
    if (roleLinks.length) {
      let revision = 0;
      sdk.onIdTokenChanged(auth, async (user) => {
        const currentRevision = ++revision;
        for (const [, link] of roleLinks) link.hidden = true;
        const claims = await getRoleClaims(user);
        if (currentRevision === revision) {
          for (const [role, link] of roleLinks) link.hidden = claims[role] !== true;
        }
      });
    }
    showStatus('');

    emailMode.addEventListener('click', () => {
      showEmailMode(!creatingAccount);
      showStatus('');
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const action = creatingAccount ? sdk.createUserWithEmailAndPassword : sdk.signInWithEmailAndPassword;
      runAuthAction(async () => {
        await action(auth, email.value.trim(), password.value);
      }, creatingAccount ? 'Creating your account…' : 'Signing in…', 'Could not sign in. Please try again.');
    });

    resetPassword.addEventListener('click', () => {
      if (!email.reportValidity()) return;

      runAuthAction(async () => {
        try {
          await sdk.sendPasswordResetEmail(auth, email.value.trim());
        } catch (error) {
          if (error.code !== 'auth/user-not-found') throw error;
        }
        return 'If an account exists for that email address, you’ll receive a password reset link.';
      }, 'Requesting a password reset…', 'Could not request a password reset. Please try again.');
    });

    googleSignIn.addEventListener('click', () => {
      runAuthAction(async () => {
        await sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider());
      }, 'Opening Google sign-in…', 'Could not sign in with Google. Please try again.');
    });

    signOut.addEventListener('click', () => {
      runAuthAction(() => sdk.signOut(auth), 'Signing out…', 'Could not sign out. Please try again.');
    });

    return auth;
  } catch {
    showStatus('Sign-in is unavailable. Reload the page to try again.');
    return null;
  }
}

export const authReady = initializeAuth();
