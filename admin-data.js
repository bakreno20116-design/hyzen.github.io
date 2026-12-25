// ========================================
// ADMIN DATA MANAGEMENT SYSTEM
// ========================================

// ========== USERS DATABASE ==========
function getAllUsers() {
    return JSON.parse(localStorage.getItem('allUsers') || '[]');
}

function saveUser(userData) {
    const users = getAllUsers();
    const existingIndex = users.findIndex(u => u.email === userData.email);
    
    if (existingIndex >= 0) {
        users[existingIndex] = { ...users[existingIndex], ...userData };
    } else {
        userData.id = Date.now();
        userData.registeredAt = new Date().toISOString();
        userData.orders = [];
        userData.totalSpent = 0;
        userData.orderCount = 0;
        userData.status = 'active';
        users.push(userData);
    }
    
    localStorage.setItem('allUsers', JSON.stringify(users));
    return userData;
}

function deleteUser(userId) {
    const users = getAllUsers().filter(u => u.id !== userId);
    localStorage.setItem('allUsers', JSON.stringify(users));
}

function updateUserStatus(userId, status) {
    const users = getAllUsers();
    const user = users.find(u => u.id === userId);
    if (user) {
        user.status = status;
        localStorage.setItem('allUsers', JSON.stringify(users));
    }
}

// ========== ORDERS DATABASE ==========
function getAllOrders() {
    return JSON.parse(localStorage.getItem('allOrders') || '[]');
}

function createOrder(orderData) {
    const orders = getAllOrders();
    
    // ✅ إنشاء ID فريد
    orderData.id = 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    orderData.createdAt = new Date().toISOString();
    orderData.status = orderData.status || 'pending';
    
    // ✅ تأكد إن userEmail موجود
    if (!orderData.userEmail) {
        orderData.userEmail = localStorage.getItem('userEmail') || 'guest';
    }
    
    orders.push(orderData);
    localStorage.setItem('allOrders', JSON.stringify(orders));
    
    // ✅ Update user's order count ONLY for this specific user
    const users = getAllUsers();
    const userIndex = users.findIndex(u => u.email === orderData.userEmail);
    
    if (userIndex >= 0) {
        if (!users[userIndex].orders) users[userIndex].orders = [];
        users[userIndex].orders.push(orderData.id);
        users[userIndex].orderCount = (users[userIndex].orderCount || 0) + 1;
        users[userIndex].totalSpent = (users[userIndex].totalSpent || 0) + orderData.total;
        users[userIndex].lastPurchase = new Date().toISOString();
        localStorage.setItem('allUsers', JSON.stringify(users));
    }
    
    return orderData;
}

function updateOrderStatus(orderId, status) {
    const orders = getAllOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
        const previousStatus = order.status;
        order.status = status;
        order.updatedAt = new Date().toISOString();
        if (status === 'completed' && previousStatus !== 'completed') {
            order.completedAt = order.updatedAt;
        }
        localStorage.setItem('allOrders', JSON.stringify(orders));
        if (status === 'completed') {
            syncUserLoyaltyRewards(order.userEmail);
        }
    }
}

const LOYALTY_ORDERS_PER_REWARD = 6;

function syncUserLoyaltyRewards(userEmail) {
    if (!userEmail) return [];

    const users = getAllUsers();
    let user = users.find(item => item.email === userEmail);
    if (!user) {
        user = {
            id: Date.now(),
            email: userEmail,
            name: localStorage.getItem('userName') || userEmail,
            registeredAt: new Date().toISOString(),
            orders: [],
            totalSpent: 0,
            orderCount: 0,
            status: 'active',
            loyaltyRewards: []
        };
        users.push(user);
    }

    const completedOrders = getAllOrders().filter(order =>
        order.userEmail === userEmail && order.status === 'completed'
    );
    const rewardThreshold = Math.floor(completedOrders.length / LOYALTY_ORDERS_PER_REWARD);
    const rewards = Array.isArray(user.loyaltyRewards) ? user.loyaltyRewards : [];

    for (let threshold = 1; threshold <= rewardThreshold; threshold += 1) {
        const completedAtThreshold = threshold * LOYALTY_ORDERS_PER_REWARD;
        if (rewards.some(reward => reward.completedOrderThreshold === completedAtThreshold)) continue;

        let randomPart;
        let code;
        const knownCodes = new Set(users.flatMap(item => (item.loyaltyRewards || []).map(reward => reward.code)));
        do {
            randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
            code = `HYZEN-${randomPart}`;
        } while (knownCodes.has(code));
        rewards.push({
            code,
            completedOrderThreshold: completedAtThreshold,
            issuedAt: new Date().toISOString()
        });
    }

    user.loyaltyRewards = rewards;
    localStorage.setItem('allUsers', JSON.stringify(users));
    return rewards;
}

function getUserLoyaltyState(userEmail) {
    const completedOrders = getAllOrders().filter(order =>
        order.userEmail === userEmail && order.status === 'completed'
    ).length;
    const rewards = syncUserLoyaltyRewards(userEmail);
    const stampsTowardNextReward = completedOrders % LOYALTY_ORDERS_PER_REWARD;

    return {
        completedOrders,
        stampsTowardNextReward,
        ordersRemaining: LOYALTY_ORDERS_PER_REWARD - stampsTowardNextReward,
        rewards: [...rewards].sort((a, b) => b.completedOrderThreshold - a.completedOrderThreshold)
    };
}

function deleteOrder(orderId) {
    const orders = getAllOrders().filter(o => o.id !== orderId);
    localStorage.setItem('allOrders', JSON.stringify(orders));
}

// ========== PRODUCTS DATABASE ==========
// ========== PRODUCTS DATABASE ==========
function getStoredProducts() {
    const stored = localStorage.getItem('editedProducts');
    if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.length > 0) {
            return parsed;
        }
    }
    
    // ✅ Fallback: خذ من products-data.js واحفظها تلقائياً
    if (typeof products !== 'undefined' && products.length > 0) {
        const freshProducts = [...products];
        localStorage.setItem('editedProducts', JSON.stringify(freshProducts));
        return freshProducts;
    }
    
    return [];
}

function saveProducts(productsArray) {
    localStorage.setItem('editedProducts', JSON.stringify(productsArray));
}

function updateProduct(productId, updates) {
    const products = getStoredProducts();
    const index = products.findIndex(p => p.id === productId);
    if (index >= 0) {
        products[index] = { ...products[index], ...updates };
        saveProducts(products);
        return products[index];
    }
    return null;
}

function addNewProduct(productData) {
    const products = getStoredProducts();
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    productData.id = newId;
    products.push(productData);
    saveProducts(products);
    return productData;
}

function deleteProduct(productId) {
    const products = getStoredProducts().filter(p => p.id !== productId);
    saveProducts(products);
}

// ========== STATISTICS ==========
function getStatistics() {
    const users = getAllUsers();
    const orders = getAllOrders();
    const products = getStoredProducts();
    
    const totalRevenue = orders
        .filter(o => o.status === 'completed')
        .reduce((sum, o) => sum + (o.total || 0), 0);
    
    const pendingRevenue = orders
        .filter(o => o.status === 'pending' || o.status === 'processing')
        .reduce((sum, o) => sum + (o.total || 0), 0);
    
    const outOfStock = products.filter(p => p.stock === 0).length;
    const lowStock = products.filter(p => p.stock > 0 && p.stock < 5).length;
    
    // Sales by day (last 7 days)
    const salesByDay = {};
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const key = date.toISOString().split('T')[0];
        salesByDay[key] = 0;
        last7Days.push(key);
    }
    
    orders.forEach(order => {
        const orderDate = order.createdAt.split('T')[0];
        if (salesByDay[orderDate] !== undefined) {
            salesByDay[orderDate] += order.total || 0;
        }
    });
    
    // Top products
    const productSales = {};
    orders.forEach(order => {
        (order.items || []).forEach(item => {
            if (!productSales[item.id]) {
                productSales[item.id] = { 
                    id: item.id,
                    name: item.name,
                    count: 0, 
                    revenue: 0 
                };
            }
            productSales[item.id].count += item.quantity || 1;
            productSales[item.id].revenue += (item.priceNew || 0) * (item.quantity || 1);
        });
    });
    
    const topProducts = Object.values(productSales)
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
    
    return {
        totalUsers: users.length,
        activeUsers: users.filter(u => u.status === 'active').length,
        totalOrders: orders.length,
        completedOrders: orders.filter(o => o.status === 'completed').length,
        pendingOrders: orders.filter(o => o.status === 'pending').length,
        processingOrders: orders.filter(o => o.status === 'processing').length,
        totalRevenue,
        pendingRevenue,
        totalProducts: products.length,
        outOfStock,
        lowStock,
        salesByDay,
        last7Days,
        topProducts
    };
}

// ========== ACTIVITY LOG ==========
function logActivity(action, details) {
    const activities = JSON.parse(localStorage.getItem('adminActivities') || '[]');
    activities.unshift({
        id: Date.now(),
        action,
        details,
        timestamp: new Date().toISOString()
    });
    // Keep only last 50
    if (activities.length > 50) activities.pop();
    localStorage.setItem('adminActivities', JSON.stringify(activities));
}

function getActivities() {
    return JSON.parse(localStorage.getItem('adminActivities') || '[]');
}
