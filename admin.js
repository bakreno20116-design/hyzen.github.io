// Access is granted only by a Firebase-issued custom admin claim.
function escapeAdminHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
}

function formatAdminMoney(value) {
    const amount = Number(value);
    return `JD ${Number.isFinite(amount) ? amount.toFixed(2) : '0.00'}`;
}

function formatAdminDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? 'Date unavailable'
        : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

function showAdminAccessState(message, signedIn = false) {
    const label = document.getElementById('adminAccessMessage');
    const signInLink = document.getElementById('adminSignInLink');
    if (label) label.textContent = message;
    if (signInLink) signInLink.hidden = signedIn;
}

function initializeAdminAccess() {
    const auth = window.getHyzenFirebaseAuth?.();
    if (!auth) {
        showAdminAccessState('Firebase Authentication is unavailable. Admin access stays locked.');
        return;
    }

    auth.onAuthStateChanged(async user => {
        if (!user) {
            showAdminAccessState('Sign in with an approved Firebase administrator account to continue.');
            return;
        }

        try {
            const token = await user.getIdTokenResult(true);
            const isOwner = ['bakreno20116@gmail.com', 'robloxstore2012795@gmail.com'].includes(user.email) && user.emailVerified;
            if (token.claims.admin !== true && !isOwner) {
                showAdminAccessState('This account does not have the Firebase admin role.');
                return;
            }

            const email = user.email || 'Verified administrator';
            document.getElementById('adminMiniName').textContent = user.displayName || 'Admin';
            document.getElementById('adminMiniEmail').textContent = email;
            document.getElementById('adminAccountEmail').textContent = email;
            document.body.classList.add('admin-authorized');
            loadDashboard();
        } catch (error) {
            console.error('Admin role verification failed:', error);
            showAdminAccessState('Could not verify your Firebase administrator role. Try signing in again.', true);
        }
    });
}

// ========== PAGE SWITCHING ==========
function switchPage(page) {
    document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');
    
    const navLink = document.querySelector(`.nav-link[data-page="${page}"]`);
    if (navLink) navLink.classList.add('active');
    
    const titles = {
        dashboard: { t: 'Dashboard', d: 'Welcome back, Administrator' },
        products: { t: 'Products', d: 'Manage all your products' },
        orders: { t: 'Orders', d: 'Track and manage orders' },
        users: { t: 'Users', d: 'View and manage users' },
        analytics: { t: 'Analytics', d: 'Detailed insights and stats' },
        activity: { t: 'Activity Log', d: 'Recent admin activities' },
        settings: { t: 'Settings', d: 'Configure your admin panel' }
    };
    
    if (titles[page]) {
        document.getElementById('pageTitle').textContent = titles[page].t;
        document.getElementById('pageDesc').textContent = titles[page].d;
    }
    
    // Load page data
    if (page === 'dashboard') loadDashboard();
    if (page === 'products') loadProducts();
    if (page === 'orders') loadOrders();
    if (page === 'users') loadUsers();
    if (page === 'analytics') loadAnalytics();
    if (page === 'activity') loadActivity();
}

document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage(link.dataset.page);
    });
});

// ========== DASHBOARD ==========
function loadDashboard() {
    const stats = getStatistics();
    
    // Update sidebar badges
    document.getElementById('productsCount').textContent = stats.totalProducts;
    document.getElementById('ordersCount').textContent = stats.totalOrders;
    document.getElementById('usersCount').textContent = stats.totalUsers;
    
    // Stats cards
    document.getElementById('statsGrid').innerHTML = `
        <div class="stat-card">
            <div class="stat-top">
                <div>
                    <div class="stat-label">Total Revenue</div>
                </div>
                <div class="stat-icon gold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="12" y1="1" x2="12" y2="23"/>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                </div>
            </div>
            <div class="stat-value">JD ${stats.totalRevenue.toFixed(2)}</div>
            <div class="stat-change up">
                ↑ Pending: JD ${stats.pendingRevenue.toFixed(2)}
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-top">
                <div>
                    <div class="stat-label">Total Orders</div>
                </div>
                <div class="stat-icon blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="9" cy="21" r="1"/>
                        <circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                </div>
            </div>
            <div class="stat-value">${stats.totalOrders}</div>
            <div class="stat-change up">
                ✓ Completed: ${stats.completedOrders}
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-top">
                <div>
                    <div class="stat-label">Total Users</div>
                </div>
                <div class="stat-icon green">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                    </svg>
                </div>
            </div>
            <div class="stat-value">${stats.totalUsers}</div>
            <div class="stat-change up">
                Active: ${stats.activeUsers}
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-top">
                <div>
                    <div class="stat-label">Products</div>
                </div>
                <div class="stat-icon purple">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                    </svg>
                </div>
            </div>
            <div class="stat-value">${stats.totalProducts}</div>
            <div class="stat-change ${stats.outOfStock > 0 ? 'down' : 'up'}">
                Low Stock: ${stats.lowStock} | Out: ${stats.outOfStock}
            </div>
        </div>
    `;
    
    // Sales chart
    renderSalesChart(stats);
    
    // Top products
    renderTopProducts(stats.topProducts);
    
    // Recent orders
    renderRecentOrders();
}

function renderSalesChart(stats) {
    const chart = document.getElementById('salesChart');
    const maxValue = Math.max(...Object.values(stats.salesByDay), 1);
    
    chart.innerHTML = stats.last7Days.map(day => {
        const value = stats.salesByDay[day] || 0;
        const height = (value / maxValue) * 100;
        const dayName = new Date(day).toLocaleDateString('en', { weekday: 'short' });
        return `
            <div class="chart-bar-wrap">
                <div class="chart-bar" style="height: ${height}%">
                    <div class="chart-tooltip">JD ${value.toFixed(2)}</div>
                </div>
                <div class="chart-bar-label">${dayName}</div>
            </div>
        `;
    }).join('');
}

function renderTopProducts(topProducts) {
    const container = document.getElementById('topProductsList');
    
    if (topProducts.length === 0) {
        container.innerHTML = '<div class="empty-state">No sales yet</div>';
        return;
    }
    
    container.innerHTML = topProducts.map((p, i) => `
        <div class="top-product-item">
            <div class="top-product-rank">${i + 1}</div>
            <div class="top-product-info">
                <div class="top-product-name">${p.name}</div>
                <div class="top-product-stat">${p.count} sold</div>
            </div>
            <div class="top-product-value">JD ${p.revenue.toFixed(2)}</div>
        </div>
    `).join('');
}

function renderRecentOrders() {
    const orders = getAllOrders().slice(-5).reverse();
    const container = document.getElementById('recentOrdersList');
    
    if (orders.length === 0) {
        container.innerHTML = '<div class="empty-state">No orders yet</div>';
        return;
    }
    
    container.innerHTML = orders.map(o => `
        <div class="recent-order-item">
            <div class="order-id-cell">${escapeAdminHtml(o.id || '—')}</div>
            <div class="order-customer-cell">
                <strong>${escapeAdminHtml(o.userName || 'Guest')}</strong>
                <span>${escapeAdminHtml(o.userEmail || 'No email on order')}</span>
            </div>
            <div class="cell-price">${formatAdminMoney(o.total)}</div>
            <div><span class="status-badge-t ${escapeAdminHtml(o.status || 'pending')}">${escapeAdminHtml(o.status || 'pending')}</span></div>
        </div>
    `).join('');
}

// ========== PRODUCTS ==========
// ========== PRODUCTS ==========
let currentProductFilter = 'all';

function loadProducts() {
    // ✅ اجلب المنتجات من localStorage أو من products-data.js
    let allProducts = getStoredProducts();
    
    // ✅ إذا localStorage فاضي، خذ من products الأصلية واحفظها
    if (!allProducts || allProducts.length === 0) {
        if (typeof products !== 'undefined' && products.length > 0) {
            allProducts = [...products];
            saveProducts(allProducts);
        }
    }
    
    console.log('📦 Total products loaded:', allProducts.length); // للتحقق
    
    let filtered = allProducts;
    
    if (currentProductFilter === 'bestseller') {
        filtered = allProducts.filter(p => p.bestseller === true);
    }
    if (currentProductFilter === 'low-stock') {
        filtered = allProducts.filter(p => p.stock > 0 && p.stock < 5);
    }
    if (currentProductFilter === 'out-of-stock') {
        filtered = allProducts.filter(p => p.stock === 0);
    }
    
    const table = document.getElementById('productsTable');
    
    if (!table) {
        console.error('❌ Products table not found!');
        return;
    }
    
    if (filtered.length === 0) {
        table.innerHTML = `
            <div class="empty-state">
                No products found in "${currentProductFilter}" filter
                <br><br>
                <button class="btn-primary" onclick="resetProducts()">🔄 Reload All Products</button>
            </div>
        `;
        return;
    }
    
    table.innerHTML = filtered.map(p => {
        const stockClass = p.stock === 0 ? 'out' : p.stock < 5 ? 'low' : 'good';
        const imgSrc = p.image || `${p.id}.png`;
        return `
            <div class="table-row-data product-row">
                <div class="product-thumb">
                    <img src="${imgSrc}" alt="${p.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='📦'">
                </div>
                <div>
                    <div style="color: var(--text-primary); font-weight: 600;">${p.name}</div>
                    <div style="font-size: 11px; color: var(--text-muted);">${p.desc || ''}</div>
                    ${p.bestseller ? '<span style="font-size: 9px; background: rgba(166, 166, 166,0.15); color: var(--accent); padding: 2px 6px; border-radius: 10px; margin-top: 3px; display: inline-block;">⭐ BESTSELLER</span>' : ''}
                </div>
                <div style="font-size: 12px;">${p.category || '-'}</div>
                <div>
                    <div class="cell-price">JD ${(p.priceNew || 0).toFixed(2)}</div>
                    ${p.priceOld ? `<div style="text-decoration: line-through; color: var(--text-muted); font-size: 11px;">JD ${p.priceOld.toFixed(2)}</div>` : ''}
                </div>
                <div><span class="stock-badge ${stockClass}">${p.stock}</span></div>
                <div>${p.badge ? `<span style="background: var(--accent); color: #1a1a1a; padding: 3px 8px; border-radius: 8px; font-size: 10px; font-weight: 700;">${p.badge}</span>` : '-'}</div>
                <div class="actions-cell">
                    <button class="action-btn" onclick="editProduct(${p.id})" title="Edit">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="action-btn danger" onclick="removeProduct(${p.id})" title="Delete">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    // Update products count in sidebar
    const countEl = document.getElementById('productsCount');
    if (countEl) countEl.textContent = allProducts.length;
}

// ✅ دالة لإعادة تحميل المنتجات من الملف الأصلي
function resetProducts() {
    if (!confirm('This will reload all products from the original data. Continue?')) return;
    
    localStorage.removeItem('editedProducts');
    
    if (typeof products !== 'undefined' && products.length > 0) {
        saveProducts([...products]);
        alert(`✅ ${products.length} products loaded successfully!`);
    }
    
    loadProducts();
    loadDashboard();
}

document.querySelectorAll('#page-products .filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('#page-products .filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentProductFilter = tab.dataset.filter;
        loadProducts();
    });
});

// ========== PRODUCT MODAL ==========
function openProductModal(productId = null) {
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('modalTitle').textContent = 'Add Product';
    
    if (productId) {
        const p = getStoredProducts().find(x => x.id === productId);
        if (p) {
            document.getElementById('productId').value = p.id;
            document.getElementById('prodName').value = p.name || '';
            document.getElementById('prodImage').value = p.image || `${p.id}.png`;
            document.getElementById('prodDesc').value = p.desc || '';
            document.getElementById('prodFullDesc').value = p.fullDesc || '';
            document.getElementById('prodPriceNew').value = p.priceNew || '';
            document.getElementById('prodPriceOld').value = p.priceOld || '';
            document.getElementById('prodStock').value = p.stock || 0;
            document.getElementById('prodBadge').value = p.badge || '';
            document.getElementById('prodCategory').value = p.category || 'steal-a-brainrot';
            document.getElementById('prodBestseller').checked = !!p.bestseller;
            document.getElementById('modalTitle').textContent = 'Edit Product';
        }
    }
    
    document.getElementById('productModal').classList.add('show');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
}

function editProduct(id) {
    openProductModal(id);
}

function removeProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    const p = getStoredProducts().find(x => x.id === id);
    deleteProduct(id);
    logActivity('Product Deleted', `Deleted: ${p?.name || id}`);
    loadProducts();
    loadDashboard();
}

document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('productId').value;
    const data = {
        name: document.getElementById('prodName').value,
        image: document.getElementById('prodImage').value,
        desc: document.getElementById('prodDesc').value,
        fullDesc: document.getElementById('prodFullDesc').value,
        priceNew: parseFloat(document.getElementById('prodPriceNew').value),
        priceOld: document.getElementById('prodPriceOld').value ? parseFloat(document.getElementById('prodPriceOld').value) : null,
        stock: parseInt(document.getElementById('prodStock').value),
        badge: document.getElementById('prodBadge').value || null,
        category: document.getElementById('prodCategory').value,
        bestseller: document.getElementById('prodBestseller').checked
    };
    
    if (id) {
        updateProduct(parseInt(id), data);
        logActivity('Product Updated', `Updated: ${data.name}`);
    } else {
        addNewProduct(data);
        logActivity('Product Added', `Added: ${data.name}`);
    }
    
    closeProductModal();
    loadProducts();
    loadDashboard();
});

// ========== ORDERS ==========
let currentOrderFilter = 'all';

function loadOrders() {
    const orders = getAllOrders();
    let filtered = [...orders];
    
    if (currentOrderFilter !== 'all') {
        filtered = orders.filter(o => o.status === currentOrderFilter);
    }
    
    const table = document.getElementById('ordersTable');
    
    if (filtered.length === 0) {
        table.innerHTML = '<div class="empty-state">No orders found</div>';
        return;
    }
    
    table.innerHTML = filtered.reverse().map(o => {
        const orderId = String(o.id || '');
        const customerName = o.userName || 'Guest';
        const customerEmail = o.userEmail || 'No email on order';
        return `
            <div class="table-row-data order-row">
                <div class="order-id-cell">${escapeAdminHtml(orderId)}</div>
                <div class="order-customer-cell">
                    <strong>${escapeAdminHtml(customerName)}</strong>
                    <a href="mailto:${escapeAdminHtml(customerEmail)}">${escapeAdminHtml(customerEmail)}</a>
                </div>
                <div>${Array.isArray(o.items) ? o.items.length : 0} items</div>
                <div class="cell-price">${formatAdminMoney(o.total)}</div>
                <div>${escapeAdminHtml(formatAdminDate(o.createdAt))}</div>
                <div><span class="status-badge-t ${escapeAdminHtml(o.status || 'pending')}">${escapeAdminHtml(o.status || 'pending')}</span></div>
                <div class="actions-cell">
                    <button class="action-btn" onclick="viewOrder('${escapeAdminHtml(orderId)}')" title="View" aria-label="View order ${escapeAdminHtml(orderId)}">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                    <button class="action-btn danger" onclick="removeOrder('${escapeAdminHtml(orderId)}')" title="Delete" aria-label="Delete order ${escapeAdminHtml(orderId)}">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

document.querySelectorAll('#page-orders .filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('#page-orders .filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentOrderFilter = tab.dataset.filter;
        loadOrders();
    });
});

function viewOrder(orderId) {
    const order = getAllOrders().find(o => o.id === orderId);
    if (!order) return;
    
    const body = document.getElementById('orderModalBody');
    body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 20px;">
            <div>
                <div style="color: var(--text-muted); font-size: 12px;">Order ID</div>
                <div style="font-size: 18px; color: var(--text-primary); font-weight: 600;">${escapeAdminHtml(order.id)}</div>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <div>
                    <div style="color: var(--text-muted); font-size: 12px;">Customer</div>
                    <div style="color: var(--text-primary);">${escapeAdminHtml(order.userName || 'Guest')}</div>
                    <a class="order-email-link" href="mailto:${escapeAdminHtml(order.userEmail || '')}">${escapeAdminHtml(order.userEmail || 'No email on order')}</a>
                </div>
                <div>
                    <div style="color: var(--text-muted); font-size: 12px;">Date</div>
                    <div style="color: var(--text-primary);">${escapeAdminHtml(formatAdminDate(order.createdAt))}</div>
                </div>
            </div>
            
            <div>
                <div style="color: var(--text-muted); font-size: 12px; margin-bottom: 8px;">Items</div>
                ${(order.items || []).map(item => `
                    <div style="display: flex; justify-content: space-between; padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px; margin-bottom: 5px;">
                        <div>${escapeAdminHtml(item.name || 'Product')} × ${Number(item.quantity) || 1}</div>
                        <div class="cell-price">${formatAdminMoney((Number(item.priceNew) || 0) * (Number(item.quantity) || 1))}</div>
                    </div>
                `).join('')}
            </div>
            
            <div style="padding: 15px; background: rgba(166, 166, 166, 0.05); border-radius: 10px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>Subtotal:</span>
                    <span>${formatAdminMoney(order.subtotal)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>Tax:</span>
                    <span>${formatAdminMoney(order.tax)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-weight: 700; color: var(--accent); font-size: 18px; margin-top: 10px;">
                    <span>Total:</span>
                    <span>${formatAdminMoney(order.total)}</span>
                </div>
            </div>
            
            <div>
                <div style="color: var(--text-muted); font-size: 12px; margin-bottom: 8px;">Change Status</div>
                <select onchange="changeOrderStatus('${order.id}', this.value)" style="width: 100%; padding: 12px; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; color: var(--text-primary);">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </div>
        </div>
    `;
    
    document.getElementById('orderModal').classList.add('show');
}

function closeOrderModal() {
    document.getElementById('orderModal').classList.remove('show');
}

function changeOrderStatus(orderId, status) {
    updateOrderStatus(orderId, status);
    logActivity('Order Status Changed', `${orderId} → ${status}`);
    loadOrders();
    loadDashboard();
    closeOrderModal();
    setTimeout(() => viewOrder(orderId), 100);
}

function removeOrder(orderId) {
    if (!confirm('Delete this order?')) return;
    deleteOrder(orderId);
    logActivity('Order Deleted', orderId);
    loadOrders();
    loadDashboard();
}

// ========== USERS ==========
function loadUsers() {
    const users = getAllUsers();
    const allOrders = getAllOrders();
    
    document.getElementById('usersTotalCount').textContent = users.length;
    document.getElementById('usersActiveCount').textContent = users.filter(u => u.status === 'active').length;
    document.getElementById('usersBannedCount').textContent = users.filter(u => u.status === 'banned').length;
    
    const table = document.getElementById('usersTable');
    
    if (users.length === 0) {
        table.innerHTML = '<div class="empty-state">No users registered yet</div>';
        return;
    }
    
    table.innerHTML = users.reverse().map(u => {
        const initial = (u.firstName || u.email)[0].toUpperCase();
        const regDate = new Date(u.registeredAt).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });
        
        // ✅ احسب الطلبات والمبلغ من الطلبات الفعلية لهذا اليوزر
        const userOrders = allOrders.filter(o => o.userEmail === u.email);
        const orderCount = userOrders.length;
        const totalSpent = userOrders.reduce((sum, o) => sum + (o.total || 0), 0);
        
        return `
            <div class="table-row-data user-row">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), rgba(166, 166, 166,0.7)); color: #1a1a1a; display: flex; align-items: center; justify-content: center; font-weight: 700;">${initial}</div>
                    <div style="color: var(--text-primary); font-weight: 600;">${u.fullName || u.email}</div>
                </div>
                <div>${u.email}</div>
                <div>${orderCount}</div>
                <div class="cell-price">JD ${totalSpent.toFixed(2)}</div>
                <div>${regDate}</div>
                <div><span class="status-badge-t ${u.status}">${u.status}</span></div>
                <div class="actions-cell">
                    <button class="action-btn" onclick="viewUser(${u.id})" title="View">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                    <button class="action-btn" onclick="toggleUserStatus(${u.id})" title="Ban/Unban">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                    </button>
                    <button class="action-btn danger" onclick="removeUser(${u.id})" title="Delete">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function viewUser(userId) {
    const user = getAllUsers().find(u => u.id === userId);
    if (!user) return;
    
    // ✅ اجلب فقط طلبات هذا اليوزر تحديداً بناءً على email
    const userOrders = getAllOrders().filter(o => o.userEmail === user.email);
    const initial = (user.firstName || user.email)[0].toUpperCase();
    
    document.getElementById('userModalBody').innerHTML = `
        <div class="user-detail-body">
            <div class="user-header">
                <div class="user-big-avatar">${initial}</div>
                <div>
                    <h3 class="user-details-name">${user.fullName || 'User'}</h3>
                    <p class="user-details-email">${user.email}</p>
                    <span class="status-badge-t ${user.status}" style="margin-top: 8px; display: inline-block;">${user.status}</span>
                </div>
            </div>
            
            <div class="user-stats-row">
                <div class="user-stat-mini">
                    <div class="value">${userOrders.length}</div>
                    <div class="label">Total Orders</div>
                </div>
                <div class="user-stat-mini">
                    <div class="value">JD ${userOrders.reduce((sum, o) => sum + (o.total || 0), 0).toFixed(2)}</div>
                    <div class="label">Total Spent</div>
                </div>
                <div class="user-stat-mini">
                    <div class="value">${new Date(user.registeredAt).toLocaleDateString('en', { month: 'short', year: 'numeric' })}</div>
                    <div class="label">Member Since</div>
                </div>
            </div>
            
            <div>
                <h4 style="margin-bottom: 12px; color: var(--text-primary);">Order History (${userOrders.length})</h4>
                <div class="user-orders-list">
                    ${userOrders.length === 0 
                        ? '<div class="empty-state">No orders yet</div>' 
                        : userOrders.reverse().map(o => `
                            <div class="recent-order-item">
                                <div>${o.id}</div>
                                <div>${(o.items || []).length} items</div>
                                <div class="cell-price">JD ${o.total.toFixed(2)}</div>
                                <div><span class="status-badge-t ${o.status}">${o.status}</span></div>
                            </div>
                        `).join('')
                    }
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('userModal').classList.add('show');
}

function closeUserModal() {
    document.getElementById('userModal').classList.remove('show');
}

function toggleUserStatus(userId) {
    const user = getAllUsers().find(u => u.id === userId);
    const newStatus = user.status === 'active' ? 'banned' : 'active';
    if (!confirm(`${newStatus === 'banned' ? 'Ban' : 'Unban'} this user?`)) return;
    updateUserStatus(userId, newStatus);
    logActivity('User Status Changed', `${user.email} → ${newStatus}`);
    loadUsers();
}

function removeUser(userId) {
    if (!confirm('Delete this user permanently?')) return;
    const user = getAllUsers().find(u => u.id === userId);
    deleteUser(userId);
    logActivity('User Deleted', user?.email);
    loadUsers();
    loadDashboard();
}

// ========== ANALYTICS ==========
function loadAnalytics() {
    const stats = getStatistics();
    const users = getAllUsers();
    const orders = getAllOrders();
    
    const avgOrderValue = stats.completedOrders > 0 ? (stats.totalRevenue / stats.completedOrders).toFixed(2) : 0;
    const conversionRate = users.length > 0 ? ((stats.completedOrders / users.length) * 100).toFixed(1) : 0;
    
    document.getElementById('analyticsGrid').innerHTML = `
        <div class="stats-grid" style="grid-column: 1 / -1;">
            <div class="stat-card">
                <div class="stat-top">
                    <div><div class="stat-label">Avg Order Value</div></div>
                    <div class="stat-icon gold">💰</div>
                </div>
                <div class="stat-value">JD ${avgOrderValue}</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-top">
                    <div><div class="stat-label">Conversion Rate</div></div>
                    <div class="stat-icon green">📊</div>
                </div>
                <div class="stat-value">${conversionRate}%</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-top">
                    <div><div class="stat-label">Cancelled Orders</div></div>
                    <div class="stat-icon red">✕</div>
                </div>
                <div class="stat-value">${orders.filter(o => o.status === 'cancelled').length}</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-top">
                    <div><div class="stat-label">Total Categories</div></div>
                    <div class="stat-icon purple">📁</div>
                </div>
                <div class="stat-value">5</div>
            </div>
        </div>
        
        <div class="dashboard-card full-width">
            <div class="card-header">
                <h3>Sales Analytics (7 Days)</h3>
            </div>
            <div class="chart-container" id="analyticsChart"></div>
        </div>
    `;
    
    renderSalesChart(stats);
    const analyticsChart = document.getElementById('analyticsChart');
    const maxValue = Math.max(...Object.values(stats.salesByDay), 1);
    
    analyticsChart.innerHTML = stats.last7Days.map(day => {
        const value = stats.salesByDay[day] || 0;
        const height = (value / maxValue) * 100;
        const dayName = new Date(day).toLocaleDateString('en', { weekday: 'short' });
        return `
            <div class="chart-bar-wrap">
                <div class="chart-bar" style="height: ${height}%">
                    <div class="chart-tooltip">JD ${value.toFixed(2)}</div>
                </div>
                <div class="chart-bar-label">${dayName}</div>
            </div>
        `;
    }).join('');
}

// ========== ACTIVITY ==========
function loadActivity() {
    const activities = getActivities();
    const container = document.getElementById('activityList');
    
    if (activities.length === 0) {
        container.innerHTML = '<div class="empty-state">No activity yet</div>';
        return;
    }
    
    container.innerHTML = activities.map(a => {
        const time = new Date(a.timestamp);
        const timeStr = time.toLocaleString('en', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        const icons = {
            'Product Added': '➕',
            'Product Updated': '✏️',
            'Product Deleted': '🗑️',
            'Order Status Changed': '🔄',
            'Order Deleted': '❌',
            'User Deleted': '👤',
            'User Status Changed': '🔒'
        };
        return `
            <div class="activity-item">
                <div class="activity-icon">${icons[a.action] || '📋'}</div>
                <div class="activity-content">
                    <div class="activity-action">${a.action}</div>
                    <div class="activity-details">${a.details}</div>
                </div>
                <div class="activity-time">${timeStr}</div>
            </div>
        `;
    }).join('');
}

function clearActivity() {
    if (!confirm('Clear all activity logs?')) return;
    localStorage.removeItem('adminActivities');
    loadActivity();
}

// ========== SETTINGS / DANGER ==========
function clearAllData() {
    if (!confirm('⚠️ This clears user, order, product, and activity data saved in this browser only. Continue?')) return;
    if (!confirm('Are you REALLY sure? This cannot be undone!')) return;
    
    localStorage.removeItem('allUsers');
    localStorage.removeItem('allOrders');
    localStorage.removeItem('editedProducts');
    localStorage.removeItem('adminActivities');
    
    alert('✅ All data cleared!');
    location.reload();
}

// ========== LOGOUT ==========
async function logout() {
    if (!(await hyzenAsk('هل أنت متأكد من تسجيل الخروج؟'))) return;
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    const auth = window.getHyzenFirebaseAuth?.();
    Promise.resolve(auth?.signOut()).catch(error => console.error('Firebase sign out failed:', error))
        .finally(() => { window.location.href = '/sign-in'; });
}

// ========== CLOSE MODALS ON OVERLAY CLICK ==========
document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) this.classList.remove('show');
    });
});

// ========== AUTO LOGOUT ==========
let inactivityTimer;
function resetTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
        alert('⏰ Session expired');
        logout();
    }, 30 * 60 * 1000);
}
['mousemove', 'keydown', 'click'].forEach(evt => document.addEventListener(evt, resetTimer));
resetTimer();

// ========== INIT ==========
initializeAdminAccess();
