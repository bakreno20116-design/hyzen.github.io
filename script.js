// نافذة "هل أنت متأكد؟" بدل رسالة المتصفح
window.hyzenAsk = function (question) {
    return new Promise(function (resolve) {
        var ar = localStorage.getItem('lang') === 'ar' || /[\u0600-\u06FF]/.test(question);
        var wrap = document.createElement('div');
        wrap.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:20px';
        wrap.innerHTML = '<div role="dialog" aria-modal="true" dir="' + (ar ? 'rtl' : 'ltr') + '" style="background:#121212;color:#fff;border:1px solid #444;border-radius:22px;padding:26px;max-width:340px;width:100%;text-align:center">' +
            '<p style="font-size:18px;margin:0 0 20px"></p><div style="display:flex;gap:10px">' +
            '<button type="button" data-a="1" style="flex:1;padding:13px;border-radius:12px;border:0;background:#a6a6a6;color:#000;font-weight:700;cursor:pointer">' + (ar ? 'نعم' : 'Yes') + '</button>' +
            '<button type="button" data-a="0" style="flex:1;padding:13px;border-radius:12px;border:1px solid #666;background:none;color:#fff;cursor:pointer">' + (ar ? 'لا' : 'No') + '</button></div></div>';
        wrap.querySelector('p').textContent = question;
        wrap.onclick = function (e) {
            var a = e.target.getAttribute('data-a');
            if (a === null && e.target !== wrap) return;
            wrap.remove();
            resolve(a === '1');
        };
        document.body.appendChild(wrap);
    });
};
function productImage(p) {
    var img = p.image || (p.id + '.png');
    return /^(data:|https?:|\/)/.test(img) ? img : '/' + img;
}
// ========== THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// ========== LANGUAGE TOGGLE ==========
const langToggle = document.getElementById('langToggle');
const langText = document.getElementById('langText');

const savedLang = localStorage.getItem('lang') || 'en';
setLanguage(savedLang);

if (langToggle) {
    langToggle.addEventListener('click', () => {
        const currentLang = htmlEl.getAttribute('lang');
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        setLanguage(newLang);
        localStorage.setItem('lang', newLang);
    });
}

function setLanguage(lang) {
    htmlEl.setAttribute('lang', lang);
    htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (langText) langText.textContent = lang === 'ar' ? 'EN' : 'AR';
}

// ========== MOBILE MENU ==========
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            mobileMenu.classList.remove('active');
        }
    });
}

// ========== CUSTOM DROPDOWN (Home page only) ==========
const customSelect = document.getElementById('customSelect');
// نفعّله فقط في الصفحة الرئيسية (مش صفحة الـ shop)
if (customSelect && !document.getElementById('allProducts')) {
    const selectTrigger = document.getElementById('selectTrigger');
    const selectOptions = document.getElementById('selectOptions');
    const selectedValue = document.getElementById('selectedValue');

    if (selectTrigger && selectOptions && selectedValue) {
        selectTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            customSelect.classList.toggle('open');
        });

        selectOptions.querySelectorAll('li').forEach(option => {
            option.addEventListener('click', () => {
                selectedValue.textContent = option.textContent;
                selectOptions.querySelectorAll('li').forEach(o => o.classList.remove('active'));
                option.classList.add('active');
                customSelect.classList.remove('open');
            });
        });

        document.addEventListener('click', (e) => {
            if (!customSelect.contains(e.target)) {
                customSelect.classList.remove('open');
            }
        });
    }
}

// ========== HEADER SCROLL ==========
const header = document.getElementById('header');
let lastScroll = 0;
let scrollTimer;
// Games Dropdown
var gamesDropdown = document.querySelector('.games-dropdown');
var gamesTrigger = document.querySelector('.games-trigger');

if (gamesDropdown && gamesTrigger) {
    gamesTrigger.addEventListener('click', function(e) {
        e.stopPropagation();
        gamesDropdown.classList.toggle('open');
    });
    
    document.addEventListener('click', function(e) {
        if (!gamesDropdown.contains(e.target)) {
            gamesDropdown.classList.remove('open');
        }
    });
}
if (header) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (currentScroll > lastScroll && currentScroll > 100) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }

        lastScroll = currentScroll;

        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            header.classList.remove('hidden');
        }, 1500);
    });
}

// ========== CART COUNT ==========
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) cartCountEl.textContent = count;
}
updateCartCount();

let cartToastTimer;
function showToast(product) {
    if (!product) return;

    const isArabic = document.documentElement.lang === 'ar';
    document.querySelector('.cart-toast')?.remove();
    clearTimeout(cartToastTimer);

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartItem = cart.find(item => String(item.id) === String(product.id));
    const toast = document.createElement('aside');
    toast.className = 'cart-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    const progress = document.createElement('div');
    progress.className = 'cart-toast-progress';
    const progressBar = document.createElement('span');
    progress.appendChild(progressBar);

    const heading = document.createElement('div');
    heading.className = 'cart-toast-heading';
    const status = document.createElement('strong');
    status.textContent = isArabic ? 'تمت الإضافة إلى السلة' : 'Added to your cart';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'cart-toast-close';
    close.setAttribute('aria-label', isArabic ? 'إغلاق إشعار السلة' : 'Close cart notification');
    close.textContent = '×';
    heading.append(status, close);

    const itemRow = document.createElement('div');
    itemRow.className = 'cart-toast-item';
    const image = document.createElement('img');
    image.src = productImage(product);
    image.alt = '';
    image.onerror = () => { image.src = '/default.png'; };
    const details = document.createElement('div');
    details.className = 'cart-toast-details';
    const name = document.createElement('strong');
    name.textContent = product.name || 'Product';
    const description = document.createElement('span');
    description.textContent = isArabic ? `${cartItem?.quantity || 1} في السلة` : `${cartItem?.quantity || 1} in cart`;
    details.append(name, description);
    const price = document.createElement('strong');
    price.className = 'cart-toast-price';
    price.textContent = `JOD ${Number(product.priceNew || 0).toFixed(2)}`;
    itemRow.append(image, details, price);

    const actions = document.createElement('div');
    actions.className = 'cart-toast-actions';
    const viewCart = document.createElement('a');
    viewCart.href = '/cart';
    viewCart.textContent = isArabic ? 'عرض السلة' : 'View Cart';
    const checkout = document.createElement('a');
    checkout.href = '/cart?checkout=1';
    checkout.textContent = isArabic ? 'إتمام الطلب' : 'Go to Checkout';
    actions.append(viewCart, checkout);

    toast.append(progress, heading, itemRow, actions);
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('is-visible'));

    const dismiss = () => {
        toast.classList.remove('is-visible');
        setTimeout(() => toast.remove(), 220);
    };
    close.addEventListener('click', dismiss);
    cartToastTimer = setTimeout(dismiss, 6500);
}
window.showToast = showToast;

// ========== SEARCH (Home page) ==========
// ========== SEARCH WITH DROPDOWN (Home page) ==========
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        // يظهر بعد حرفين
        if (query.length < 2) {
            searchResults.classList.remove('active');
            searchResults.innerHTML = '';
            return;
        }

        if (typeof products !== 'undefined') {
            const filtered = products.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.desc.toLowerCase().includes(query)
            ).slice(0, 6); // أول 6 نتائج

            if (filtered.length === 0) {
                searchResults.innerHTML = `<div class="search-no-results">No products found</div>`;
            } else {
                searchResults.innerHTML = filtered.map(p => `
                    <a href="${getProductUrl(p)}" class="search-result-item">
                        <span class="search-result-name">${p.name}</span>
                        <span class="search-result-price">JD ${p.priceNew.toFixed(2)}</span>
                        <img src="${productImage(p)}" onerror="this.src='default.png'" class="search-result-img" alt="${p.name}">
                    </a>
                `).join('');
            }

            searchResults.classList.add('active');
        }
    });

    // إخفاء عند الضغط خارج البحث
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box-wrapper')) {
            searchResults.classList.remove('active');
        }
    });

    // فتح لما يرجع يضغط على input فيه نتائج
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.trim().length >= 2 && searchResults.innerHTML.trim() !== '') {
            searchResults.classList.add('active');
        }
    });
}

// ========== RENDER PRODUCTS ON HOME ==========
// ========== RENDER PRODUCTS ON HOME (Only 8) ==========
if (document.getElementById('popularProducts') && typeof products !== 'undefined') {
    // اختر أفضل 8 منتجات (اللي فيها badge "HOT" أو الأكثر مبيعاً)
    const popularProducts = products
        .filter(p => p.badge === 'HOT' || p.badge === 'NEW' || p.stock < 15)
        .slice(0, 8);
    
    // إذا ما وصلنا 8، خذ من الباقي
    if (popularProducts.length < 8) {
        const remaining = products.filter(p => !popularProducts.includes(p));
        popularProducts.push(...remaining.slice(0, 8 - popularProducts.length));
    }
    
    renderProducts('popularProducts', popularProducts);
}
// ========== AUTO LOAD FOOTER ==========
// إذا فيه عنصر <div id="footer-placeholder"></div> بالصفحة، حمّل الفوتر تلقائياً
const footerPlaceholder = document.getElementById('footer-placeholder');
if (footerPlaceholder) {
    fetch('footer.html')
        .then(res => res.text())
        .then(html => {
            footerPlaceholder.innerHTML = html;
        })
        .catch(err => console.log('Footer load failed:', err));
}
// ========== FAQ TOGGLE ==========
// ========== FAQ TOGGLE (Each independent) ==========
document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
        const item = q.parentElement;
        item.classList.toggle('active');
    });
});
// ========================================
// USER AUTH AREA (Header)
// ========================================
function renderUserAuthArea() {
    const authArea = document.getElementById('userAuthArea');
    if (!authArea) return;
    
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const isAdmin = localStorage.getItem('userRole') === 'admin' && localStorage.getItem('isAdmin') === 'true';
    
    if (!isLoggedIn) {
        // Show Sign In button
        authArea.innerHTML = `
            <a href="/sign-in" class="header-signin-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                    <polyline points="10 17 15 12 10 7"/>
                    <line x1="15" y1="12" x2="3" y2="12"/>
                </svg>
                <span>Sign In</span>
            </a>
        `;
        return;
    }
    
    // Get user data
    const userName = localStorage.getItem('userName') || 'User';
    const userEmail = localStorage.getItem('userEmail') || '';
    const firstName = localStorage.getItem('userFirstName') || userName.split(' ')[0] || 'User';
    const initial = (firstName[0] || 'U').toUpperCase();
    const displayName = firstName;
    const safeName = escapeUserText(userName);
    const safeDisplayName = escapeUserText(displayName);
    const safeEmail = escapeUserText(userEmail || 'Email unavailable');
    
    // Get user's orders count and total spent
    let orderCount = 0;
    let totalSpent = 0;
    
    if (typeof getAllUsers === 'function') {
        const user = getAllUsers().find(u => u.email === userEmail);
        if (user) {
            orderCount = user.orderCount || 0;
            totalSpent = user.totalSpent || 0;
        }
    }
    
    // Show User Profile
    authArea.innerHTML = `
        <div class="user-profile-trigger" onclick="toggleUserDropdown(event)">
            <div class="user-avatar-mini">${escapeUserText(initial)}</div>
            <span class="user-profile-label">
                <span class="user-name-mini">${safeDisplayName}</span>
                <span class="user-email-mini">${safeEmail}</span>
            </span>
            <svg class="user-chevron" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
            </svg>
        </div>
        
        <div class="user-dropdown">
            <div class="dropdown-header">
                <div class="dropdown-avatar">${escapeUserText(initial)}</div>
                <div class="dropdown-user-info">
                    <h4 class="dropdown-user-name">${safeName}</h4>
                    <p class="dropdown-user-email">${safeEmail}</p>
                </div>
            </div>
            
            <div class="dropdown-stats">
                <div class="dropdown-stat">
                    <div class="dropdown-stat-value">${orderCount}</div>
                    <div class="dropdown-stat-label">Orders</div>
                </div>
                <div class="dropdown-stat">
                    <div class="dropdown-stat-value">JD ${totalSpent.toFixed(2)}</div>
                    <div class="dropdown-stat-label">Spent</div>
                </div>
            </div>
            
            <div class="dropdown-nav">
                <a href="/my-account" class="dropdown-link">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="9" cy="21" r="1"/>
                        <circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                    <span>My Orders</span>
                </a>
                
                <a href="/cart" class="dropdown-link">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <path d="M16 10a4 4 0 0 1-8 0"/>
                    </svg>
                    <span>My Cart</span>
                </a>
                
                ${isAdmin ? `
                <a href="/admin" class="dropdown-link" style="color: var(--accent);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    <span>Admin Panel</span>
                </a>
                ` : ''}
                
                <button class="dropdown-link logout" onclick="handleLogout()">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                        <polyline points="16 17 21 12 16 7"/>
                        <line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    `;
}

function escapeUserText(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
}

// Toggle Dropdown
function toggleUserDropdown(e) {
    e.stopPropagation();
    const authArea = document.getElementById('userAuthArea');
    authArea.classList.toggle('open');
}

// Close on outside click
document.addEventListener('click', function(e) {
    const authArea = document.getElementById('userAuthArea');
    if (authArea && !authArea.contains(e.target)) {
        authArea.classList.remove('open');
    }
});

function loadAuthScript(src) {
    return new Promise((resolve, reject) => {
        if ([...document.scripts].some(script => script.src === new URL(src, location.href).href)) return resolve();
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Could not load ${src}`));
        document.head.appendChild(script);
    });
}

async function getAuthForLogout() {
    if (!window.getHyzenFirebaseAuth) {
        await loadAuthScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
        await loadAuthScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js');
        await loadAuthScript('/firebase-config.js');
    }
    return window.getHyzenFirebaseAuth?.();
}

// Logout
async function handleLogout() {
    var ar = localStorage.getItem('lang') === 'ar';
    if (!(await hyzenAsk(ar ? 'هل أنت متأكد من تسجيل الخروج؟' : 'Are you sure you want to log out?'))) return;
    try {
        const auth = await getAuthForLogout();
        await auth?.signOut();
    } catch (error) {
        console.error('Firebase sign out failed:', error);
    }
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('hyzen_user');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userFirstName');
    localStorage.removeItem('userLastName');
    localStorage.removeItem('userRole');
    window.location.href = '/';
}

// Initialize on load
renderUserAuthArea();
