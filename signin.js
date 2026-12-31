// Firebase Authentication for Hyzen Shop.
let auth;
try {
    auth = window.getHyzenFirebaseAuth?.();
    auth?.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(console.error);
} catch (error) {
    console.error('Firebase initialization failed:', error);
}

function switchTab(tab) {
    const signIn = document.getElementById('signinForm');
    const signUp = document.getElementById('signupForm');
    if (!signIn || !signUp) return;

    document.querySelectorAll('.auth-tab').forEach(button => {
        const active = button.dataset.tab === tab;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', String(active));
    });
    signIn.classList.toggle('form-hidden', tab !== 'signin');
    signUp.classList.toggle('form-hidden', tab !== 'signup');
    document.getElementById('authTitle').textContent = tab === 'signin' ? 'Sign In' : 'Create Account';
    document.getElementById('authSubtitle').textContent = tab === 'signin'
        ? 'Access your account to continue shopping'
        : 'Join Hyzen and start your journey';
    document.getElementById('authFooter').innerHTML = tab === 'signin'
        ? `Don't have an account? <a href="#" onclick="switchTab('signup'); return false;">Sign Up</a>`
        : `Already have an account? <a href="#" onclick="switchTab('signin'); return false;">Sign In</a>`;
}

function togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
}

function checkPasswordStrength(password) {
    const bars = document.querySelectorAll('#passwordStrength .strength-bar');
    const score = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
    bars.forEach((bar, index) => {
        bar.className = 'strength-bar';
        if (index < score) bar.classList.add(score < 2 ? 'weak' : score < 4 ? 'medium' : 'strong');
    });
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('authToast');
    const msg = document.getElementById('toastMessage');
    if (!toast || !msg) return;
    msg.textContent = message;
    toast.className = `auth-toast ${type} show`;
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => toast.classList.remove('show'), 4000);
}

async function saveFirebaseUser(user, provider) {
    const name = user.displayName || user.email || 'Hyzen customer';
    const token = await user.getIdTokenResult(true);
    const isAdmin = token.claims.admin === true ||
        (user.emailVerified && ['bakreno20116@gmail.com', 'robloxstore2012795@gmail.com'].includes((user.email || '').toLowerCase()));
    const sessionUser = {
        uid: user.uid,
        name,
        email: user.email || '',
        photo: user.photoURL || '',
        provider,
        isAdmin
    };
    localStorage.setItem('hyzen_user', JSON.stringify(sessionUser));
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('isAdmin', isAdmin ? 'true' : 'false');
    localStorage.setItem('userEmail', user.email || '');
    localStorage.setItem('userName', name);
    localStorage.setItem('userRole', isAdmin ? 'admin' : 'user');
    if (user.displayName) {
        const [firstName, ...lastName] = user.displayName.split(' ');
        localStorage.setItem('userFirstName', firstName || '');
        localStorage.setItem('userLastName', lastName.join(' '));
    }
}

function authErrorMessage(error) {
    const messages = {
        'auth/unauthorized-domain': 'Add this website domain to Firebase Authentication → Settings → Authorized domains.',
        'auth/operation-not-allowed': 'Enable this sign-in method in Firebase Authentication → Sign-in method.',
        'auth/invalid-api-key': 'The Firebase web app API key is invalid. Check the Firebase web app settings.',
        'auth/configuration-not-found': 'Firebase Authentication is not enabled for this Firebase project.',
        'auth/invalid-credential': 'The email or password is incorrect.',
        'auth/user-not-found': 'No account exists for this email. Create an account first.',
        'auth/wrong-password': 'The email or password is incorrect.',
        'auth/email-already-in-use': 'An account already exists with this email. Sign in instead.',
        'auth/weak-password': 'Choose a password with at least 6 characters.',
        'auth/too-many-requests': 'Too many attempts. Wait a little and try again.',
        'auth/popup-closed-by-user': 'Google sign-in was cancelled.'
    };
    return messages[error.code] || error.message || 'Sign-in failed. Please try again.';
}

async function finishSignIn(user, provider) {
    const isAdminAccount = ['bakreno20116@gmail.com', 'robloxstore2012795@gmail.com'].includes((user.email || '').toLowerCase());
    if (isAdminAccount) {
        try {
            const grantAdminRole = firebase.app().functions('us-central1').httpsCallable('ensureAdminRole');
            await grantAdminRole({});
            await user.getIdToken(true);
        } catch (error) {
            console.error('Could not activate Firebase admin access:', error.code, error.message);
        }
    }

    try {
        await saveFirebaseUser(user, provider);
    } catch (error) {
        console.error('Could not read Firebase administrator role:', error);
    }
    showToast('Signed in successfully. Opening your account…');
    const requested = new URLSearchParams(window.location.search).get('redirect');
    const safeRedirect = requested && requested.startsWith('/') && !requested.startsWith('//')
        ? requested
        : isAdminAccount ? '/admin' : '/';
    setTimeout(() => { window.location.href = safeRedirect; }, 700);
}

async function socialLogin(provider) {
    if (provider !== 'google') {
        showToast(`${provider} sign-in is not available yet.`, 'error');
        return;
    }
    if (!auth) {
        showToast('Firebase did not start. Check the Firebase web app configuration.', 'error');
        return;
    }
    try {
        const google = new firebase.auth.GoogleAuthProvider();
        google.setCustomParameters({ prompt: 'select_account' });
        const result = await auth.signInWithPopup(google);
        await finishSignIn(result.user, 'google');
    } catch (error) {
        console.error('Google sign-in failed:', error.code, error.message);
        if (error.code === 'auth/popup-blocked') {
            showToast('Allow pop-ups for this site, then try Google again.', 'error');
            return;
        }
        showToast(authErrorMessage(error), 'error');
    }
}

async function handleForgotPassword(event) {
    event.preventDefault();
    const email = document.getElementById('signinEmail').value.trim();
    if (!email) {
        showToast('Enter your email first, then choose Forgot password.', 'error');
        return;
    }
    if (!auth) return showToast('Firebase did not start. Check its configuration.', 'error');
    try {
        await auth.sendPasswordResetEmail(email);
        showToast(`Password reset email sent to ${email}.`);
    } catch (error) {
        showToast(authErrorMessage(error), 'error');
    }
}

document.querySelectorAll('.auth-tab').forEach(button => {
    button.addEventListener('click', () => switchTab(button.dataset.tab));
});

document.getElementById('signinForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!auth) return showToast('Firebase did not start. Check its configuration.', 'error');
    const form = event.currentTarget;
    const button = form.querySelector('.auth-btn');
    const email = document.getElementById('signinEmail').value.trim();
    const password = document.getElementById('signinPassword').value;
    button.classList.add('loading');
    try {
        const result = await auth.signInWithEmailAndPassword(email, password);
        await finishSignIn(result.user, 'password');
    } catch (error) {
        console.error('Email sign-in failed:', error.code, error.message);
        showToast(authErrorMessage(error), 'error');
    } finally {
        button.classList.remove('loading');
    }
});

document.getElementById('signupForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!auth) return showToast('Firebase did not start. Check its configuration.', 'error');
    const form = event.currentTarget;
    const button = form.querySelector('.auth-btn');
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signupEmailInput').value.trim();
    const password = document.getElementById('signupPassword').value;
    button.classList.add('loading');
    try {
        const result = await auth.createUserWithEmailAndPassword(email, password);
        const displayName = `${firstName} ${lastName}`.trim();
        await result.user.updateProfile({ displayName });
        await finishSignIn(result.user, 'password');
    } catch (error) {
        console.error('Email account creation failed:', error.code, error.message);
        showToast(authErrorMessage(error), 'error');
    } finally {
        button.classList.remove('loading');
    }
});

document.querySelector('.forgot-link')?.addEventListener('click', handleForgotPassword);

auth?.getRedirectResult().then(result => {
    if (result?.user) finishSignIn(result.user, 'google');
}).catch(error => {
    console.error('Google redirect sign-in failed:', error.code, error.message);
    showToast(authErrorMessage(error), 'error');
});
