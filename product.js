// ========== LOAD PRODUCT ==========
const urlParams = new URLSearchParams(window.location.search);
const requestedProductSlug = urlParams.get('product');
const productId = parseInt(urlParams.get('id')) || 1;

// تأكد إن products موجود
if (typeof products === "undefined") {
    console.error("Products array not loaded!");
}

const productSlugify = name => String(name || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
const product = (requestedProductSlug
    ? products.find(p => productSlugify(p.name) === requestedProductSlug)
    : products.find(p => p.id === productId)) || products[0];

if (product) {

    // ✅ عنوان الصفحة
    document.title = `${product.name} - Hyzen Shop`;

    // ✅ جلب العناصر
    const titleEl = document.getElementById('productTitle');
    const descEl = document.getElementById('productDescription');
    const stockEl = document.getElementById('productStock');
    const priceEl = document.getElementById('productPrice');
    const crumbEl = document.getElementById('crumbCategory');
    const oldPriceEl = document.getElementById('productPriceOld');
    const imgEl = document.getElementById('productImage'); // ✅ كان ناقص

    // ✅ تعبئة البيانات
    if (titleEl) titleEl.textContent = product.name;

    if (descEl) {
        descEl.textContent =
            `${product.desc}. High quality digital product, delivered instantly to your account. 100% safe and secure transaction.`;
    }

    if (stockEl) stockEl.textContent = product.stock;
    if (priceEl) priceEl.textContent = product.priceNew.toFixed(2);
    if (crumbEl) crumbEl.textContent = product.name.toUpperCase();

    if (oldPriceEl) {
        if (product.priceOld) {
            oldPriceEl.textContent = `JD ${product.priceOld.toFixed(2)}`;
        } else {
            oldPriceEl.style.display = 'none';
        }
    }

    // ✅ تحميل الصورة (حسب رقم المنتج)
    if (imgEl) {
        imgEl.src = productImage(product);

        imgEl.onerror = function () {
            this.src = "default.png"; // صورة احتياط
        };
    }

} else {
    console.error("Product not found");
}


// ========== ADD TO CART ==========
const addBtn = document.getElementById('addCartBtn');
if (addBtn) {
    addBtn.addEventListener('click', function () {

        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        if (typeof updateCartCount === "function") updateCartCount();
        if (typeof showToast === "function") showToast(product);

        const original = this.innerHTML;
        this.classList.add('added');
        this.innerHTML = "Added to Cart ✅";

        setTimeout(() => {
            this.classList.remove('added');
            this.innerHTML = original;
        }, 1500);
    });
}


// ========== BUY NOW ==========
const buyBtn = document.getElementById('buyNowBtn');
if (buyBtn) {
    buyBtn.addEventListener('click', function () {

        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existing = cart.find(item => item.id === product.id);

        if (!existing) {
            cart.push({ ...product, quantity: 1 });
            localStorage.setItem('cart', JSON.stringify(cart));
            if (typeof updateCartCount === "function") updateCartCount();
        }

        window.location.href = '/cart?checkout=1';
    });
}


// ========== RELATED PRODUCTS ==========
if (typeof renderProducts === "function") {
    const related = products
        .filter(p => p.id !== product.id)
        .slice(0, 4);

    renderProducts('relatedProducts', related);
}
// ========== MAGNIFIER (عدسة مكبرة) ==========
const visualBox = document.getElementById('visualBox');
const magnifierLens = document.getElementById('magnifierLens');
const productImg = document.getElementById('productImage');

if (visualBox && magnifierLens && productImg) {
    
    productImg.addEventListener('load', () => {
        magnifierLens.style.backgroundImage = `url('${productImg.src}')`;
    });
    
    // لو الصورة محملة مسبقاً
    if (productImg.complete) {
        magnifierLens.style.backgroundImage = `url('${productImg.src}')`;
    }

    visualBox.addEventListener('mousemove', (e) => {
        const rect = visualBox.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const lensSize = 180;
        const zoom = 2.5;
        
        // موقع العدسة
        let lensX = x - lensSize / 2;
        let lensY = y - lensSize / 2;
        
        // منع خروج العدسة من الصورة
        if (lensX < 0) lensX = 0;
        if (lensY < 0) lensY = 0;
        if (lensX > rect.width - lensSize) lensX = rect.width - lensSize;
        if (lensY > rect.height - lensSize) lensY = rect.height - lensSize;
        
        magnifierLens.style.left = lensX + 'px';
        magnifierLens.style.top = lensY + 'px';
        
        // موقع الصورة المكبرة داخل العدسة
        const bgX = -(x * zoom - lensSize / 2);
        const bgY = -(y * zoom - lensSize / 2);
        
        magnifierLens.style.backgroundSize = (rect.width * zoom) + 'px ' + (rect.height * zoom) + 'px';
        magnifierLens.style.backgroundPosition = bgX + 'px ' + bgY + 'px';
    });
}
