const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { HttpsError, onCall } = require('firebase-functions/v2/https');

initializeApp();

const ADMIN_EMAIL = 'bakreno20116@gmail.com';

// Only the verified Google account for this exact address can grant itself
// the admin claim. No password, service key, or bootstrap secret is shipped.
exports.ensureAdminRole = onCall(
  { region: 'us-central1', maxInstances: 2 },
  async request => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'Sign in with Google first.');
    }

    const email = String(request.auth.token.email || '').toLowerCase();
    if (email !== ADMIN_EMAIL || request.auth.token.email_verified !== true) {
      throw new HttpsError('permission-denied', 'This Google account is not approved as an administrator.');
    }

    const user = await getAuth().getUser(request.auth.uid);
    if (user.customClaims?.admin !== true) {
      await getAuth().setCustomUserClaims(request.auth.uid, {
        ...user.customClaims,
        admin: true
      });
    }

    return { admin: true };
  }
);
