// ========================================
// 🔐 ADMIN CREDENTIALS (Keep Secret!)
// ========================================
const ADMIN_CREDENTIALS = {
    email: 'hyzen.admin_x7k9@hyzenshop-secure.com',
    password: 'Hy@Zen#Admin$2025!SecureAccess_X9k7'
};

// ========== FIREBASE INIT (COMPAT) ==========
const firebaseConfig = {
    apiKey: "AIzaSyCYRUWXwT6oDXkbIIlBPx2ZjmzZytwG7UY",
    authDomain: "gen-lang-client-0890631549.firebaseapp.com",
    projectId: "gen-lang-client-0890631549",
    storageBucket: "gen-lang-client-0890631549.firebasestorage.app",
    messagingSenderId: "796217300666",
    appId: "1:796217300666:web:447e949126a7c13c4a5483",
    measurementId: "G-LFGS80DD0K"
};

if (typeof firebase !== 'undefined') {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    if (typeof firebase.analytics === 'function') {
        try {
            firebase.analytics();
        } catch (_) {
            // Analytics may be blocked by browser/ad-blocker
        }
    }
}

// ========== TAB SWITCHING ==========
function switchTab(tab) {
    const signinForm = document.getElementById('signinForm');
    const signupForm = document.getElementById('signupForm');
    const tabsSlider = document.getElementById('tabsSlider');
    const formBadge = document.getElementById('formBadge');
    const formTitle = document.getElementById('formTitle');
    const formSubtitle = document.getElementById('formSubtitle');
    const formFooter = document.getElementById('formFooter');

    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.tab-btn[data-tab="${tab}"]`)?.classList.add('active');

    if (tab === 'signin') {
        tabsSlider?.classList.remove('right');
        if (signinForm) signinForm.style.display = 'flex';
        if (signupForm) signupForm.style.display = 'none';
        if (formBadge) formBadge.innerHTML = '<span class="badge-icon">✨</span> Welcome Back';
        if (formTitle) formTitle.innerHTML = 'Sign in to <span>Hyzen</span>';
        if (formSubtitle) formSubtitle.textContent = 'Enter your credentials to access your account';
        if (formFooter) formFooter.innerHTML = `Don't have an account? <a href="#" onclick="switchTab('signup'); return false;">Create one now</a>`;
    } else {
        tabsSlider?.classList.add('right');
        if (signupForm) signupForm.style.display = 'flex';
        if (signinForm) signinForm.style.display = 'none';
        if (formBadge) formBadge.innerHTML = '<span class="badge-icon">🚀</span> Join Us';
        if (formTitle) formTitle.innerHTML = 'Create your <span>Account</span>';
        if (formSubtitle) formSubtitle.textContent = 'Start your journey with Hyzen today';
        if (formFooter) formFooter.innerHTML = `Already have an account? <a href="#" onclick="switchTab('signin'); return false;">Sign in instead</a>`;
    }
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// ========== TOGGLE PASSWORD ==========
function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';

    btn.innerHTML = isPassword ? `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
        </svg>
    ` : `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
        </svg>
    `;
}

// ========== PASSWORD STRENGTH ==========
function checkPasswordStrength(password) {
    const checks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    Object.keys(checks).forEach(check => {
        const li = document.querySelector(`[data-check="${check}"]`);
        if (li) li.classList.toggle('valid', checks[check]);
    });

    const score = Object.values(checks).filter(Boolean).length;
    const bars = document.querySelectorAll('.strength-bars .bar');
    const text = document.querySelector('.strength-text');

    bars.forEach(bar => bar.className = 'bar');
    if (text) text.className = 'strength-text';

    if (password.length === 0) {
        if (text) text.textContent = 'Password strength';
        return;
    }

    const levels = ['weak', 'medium', 'good', 'strong'];
    const texts = ['Weak password', 'Medium password', 'Good password', 'Strong password'];
    const level = levels[score - 1] || 'weak';

    for (let i = 0; i < score; i++) {
        bars[i].classList.add(`filled-${level}`);
    }

    if (text) {
        text.classList.add(level);
        text.textContent = texts[score - 1] || 'Too weak';
    }
}

// ========== GOOGLE BUTTON LISTENER (SAFE) ==========
const googleBtn =
    document.getElementById('googleSignInBtn') ||
    document.querySelector('[data-provider="google"], .google-btn, #google-login');

googleBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    socialLogin('google');
});

// ========== EMAIL VALIDATION ==========
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ========== INPUT VALIDATION ==========
document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', function () {
        const field = this.closest('.input-field');
        const error = this.closest('.input-group')?.querySelector('.input-error');

        if (this.type === 'email' || this.id === 'signinEmail') {
            const isValid = validateEmail(this.value) || this.value.length === 0;
            field?.classList.toggle('valid', isValid && this.value.length > 0);
            field?.classList.toggle('error', !isValid && this.value.length > 0);

            if (error) {
                if (!isValid && this.value.length > 0) {
                    error.textContent = 'Please enter a valid email';
                    error.classList.add('show');
                } else {
                    error.classList.remove('show');
                }
            }
        }
    });
});

// ========================================
// 🔐 SIGN IN SUBMIT (with Admin Check)
// ========================================
document.getElementById('signinForm')?.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = this.querySelector('input[type="text"], input[type="email"]')?.value.trim() || '';
    const password = document.getElementById('signinPassword')?.value || '';
    const btn = this.querySelector('.auth-btn');

    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        btn?.classList.add('loading');
        localStorage.clear();

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', 'Administrator');
        localStorage.setItem('userFirstName', 'Admin');
        localStorage.setItem('userLastName', '');
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('loginTime', new Date().toISOString());

        showToast('🔐 Welcome Admin!', 'Redirecting...', 'success');

        setTimeout(() => {
            btn?.classList.remove('loading');
            window.location.href = 'admin.html';
        }, 1500);
        return;
    }

    btn?.classList.add('loading');

    setTimeout(() => {
        btn?.classList.remove('loading');

        let userData = null;
        if (typeof getAllUsers === 'function') {
            const users = getAllUsers();
            userData = users.find(u => u.email === email);
        }

        if (!userData) {
            showToast('Not Found', 'User not found. Please sign up first!', 'error');
            return;
        }

        localStorage.removeItem('isAdmin');
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('isAdmin', 'false');
        localStorage.setItem('userEmail', userData.email);
        localStorage.setItem('userName', userData.fullName || userData.email);
        localStorage.setItem('userFirstName', userData.firstName || '');
        localStorage.setItem('userLastName', userData.lastName || '');
        localStorage.setItem('userRole', 'user');

        showToast('Welcome back', userData.firstName || 'User', 'success');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1200);
});

// ========== SIGN UP SUBMIT ==========
document.getElementById('signupForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('.auth-btn');

    const firstName = document.getElementById('firstName')?.value.trim() || '';
    const lastName = document.getElementById('lastName')?.value.trim() || '';
    const email = document.getElementById('signupEmailInput')?.value.trim() || '';
    const password = document.getElementById('signupPassword')?.value || '';

    if (!firstName || !lastName) {
        showToast('Missing Info', 'Please enter your full name', 'error');
        return;
    }
    if (password.length < 8) {
        showToast('Weak Password', 'Password must be at least 8 characters', 'error');
        return;
    }

    btn?.classList.add('loading');

    setTimeout(() => {
        btn?.classList.remove('loading');

        const userData = {
            email,
            firstName,
            lastName,
            fullName: `${firstName} ${lastName}`,
            password
        };

        if (typeof saveUser === 'function') {
            saveUser(userData);
        }

        showToast(`Welcome ${firstName}!`, 'Account created!', 'success');

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('isAdmin', 'false');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userFirstName', firstName);
        localStorage.setItem('userLastName', lastName);
        localStorage.setItem('userName', `${firstName} ${lastName}`);
        localStorage.setItem('userRole', 'user');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1500);
});

// ========== SOCIAL LOGIN ==========
async function socialLogin(provider) {
    if (provider === 'google') {
        if (typeof firebase === 'undefined' || !firebase.apps.length) {
            showToast('Error', 'Firebase is not initialized yet.', 'error');
            return;
        }

        const auth = firebase.auth();
        const googleProvider = new firebase.auth.GoogleAuthProvider();
        googleProvider.setCustomParameters({ prompt: 'select_account' });

        showToast('Connecting...', 'Redirecting to Google', 'info');

        try {
            const result = await auth.signInWithPopup(googleProvider);
            const user = result.user;

            const sessionUser = {
                uid: user.uid,
                name: user.displayName,
                email: user.email,
                photo: user.photoURL,
                provider: 'google'
            };

            localStorage.setItem('hyzen_user', JSON.stringify(sessionUser));
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('isAdmin', 'false');
            localStorage.setItem('userEmail', user.email || '');
            localStorage.setItem('userName', user.displayName || user.email || '');
            localStorage.setItem('userRole', 'user');

            showToast('Success', `Signed in as ${user.email}`, 'success');

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 900);
        } catch (error) {
            console.error('Google Sign-In Error:', error.code, error.message);

            if (error.code === 'auth/popup-blocked') {
                await auth.signInWithRedirect(googleProvider);
                return;
            }

            if (error.code === 'auth/popup-closed-by-user') {
                showToast('Cancelled', 'Google sign-in was cancelled.', 'error');
                return;
            }

            if (error.code === 'auth/unauthorized-domain') {
                showToast('Error', 'Add this domain to Firebase Authorised domains.', 'error');
                return;
            }

            if (error.code === 'auth/operation-not-allowed') {
                showToast('Error', 'Enable Google provider in Firebase Auth.', 'error');
                return;
            }

            showToast('Error', 'Could not sign in with Google.', 'error');
        }
        return;
    }

    showToast('Connecting...', `Redirecting to ${provider.charAt(0).toUpperCase() + provider.slice(1)}`, 'info');
    setTimeout(() => {
        showToast('Coming Soon', `${provider} login will be available soon!`, 'info');
    }, 2000);
}

// ========== FORGOT PASSWORD ==========
function showForgotModal() {
    document.getElementById('forgotModal')?.classList.add('show');
}

function closeForgotModal() {
    document.getElementById('forgotModal')?.classList.remove('show');
}

document.getElementById('forgotModal')?.addEventListener('click', function (e) {
    if (e.target === this) closeForgotModal();
});

async function handleForgotPassword(e) {
    e.preventDefault();
    const email = e.target.querySelector('input')?.value || '';

    if (!validateEmail(email)) {
        showToast('Invalid Email', 'Please enter a valid email', 'error');
        return;
    }

    const btn = e.target.querySelector('.submit-btn');
    if (btn) {
        btn.disabled = true;
        const span = btn.querySelector('.btn-content span');
        if (span) span.textContent = 'Sending...';
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    closeForgotModal();
    showToast('Email Sent! 📧', `Reset link sent to ${email}`, 'success');
}

// ========== TOAST ==========
let toastTimeout;

function showToast(title, message, type = 'success') {
    const toast = document.getElementById('toast');
    const iconEl = document.getElementById('toastIcon');
    const titleEl = document.getElementById('toastTitle');
    const messageEl = document.getElementById('toastMessage');

    if (!toast || !iconEl || !titleEl || !messageEl) return;

    const icons = {
        success: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
        error: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
        info: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
    };

    iconEl.innerHTML = icons[type] || icons.info;
    titleEl.textContent = title;
    messageEl.textContent = message;

    toast.className = 'toast-notification ' + type;
    setTimeout(() => toast.classList.add('show'), 10);

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => hideToast(), 4000);
}

function hideToast() {
    document.getElementById('toast')?.classList.remove('show');
}

// ========== STATS COUNTER ==========
function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (Number.isNaN(target)) return;
    const duration = 2000;
    const steps = 60;
    const stepValue = target / steps;
    let current = 0;
    let count = 0;

    const timer = setInterval(() => {
        current += stepValue;
        count++;
        if (count >= steps) {
            el.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current).toLocaleString();
        }
    }, duration / steps);
}

window.addEventListener('load', () => {
    document.querySelectorAll('.stat-value').forEach(el => {
        setTimeout(() => animateCounter(el), 500);
    });
});
