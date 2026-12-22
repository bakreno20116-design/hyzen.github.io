// ========== RENDER ALL PRODUCTS ==========
if (document.getElementById('allProducts')) {
    renderProducts('allProducts', products);
}

// ========== SHOP SEARCH ==========
const shopSearchInput = document.getElementById('shopSearchInput');
if (shopSearchInput) {
    shopSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.desc.toLowerCase().includes(query)
        );
        renderProducts('allProducts', filtered);
    });
}

// ========== CATEGORY CLICK - Scroll to Products ==========
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const category = card.dataset.category;
        
        // إزالة الـ featured من الكل وإضافتها للمختار
        document.querySelectorAll('.category-card').forEach(c => c.classList.remove('featured'));
        card.classList.add('featured');
        
        // Scroll لقسم المنتجات
        document.querySelector('.products-section').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        console.log('Selected category:', category);
        // لاحقاً: فلترة المنتجات حسب الفئة
    });
});

// ========== CUSTOM DROPDOWN (Shop) ==========
// نفس منطق dropdown الرئيسي بس للتأكيد
const shopDropdown = document.getElementById('customSelect');
if (shopDropdown) {
    const trigger = document.getElementById('selectTrigger');
    const options = document.getElementById('selectOptions');
    const valueEl = document.getElementById('selectedValue');
    
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        shopDropdown.classList.toggle('open');
    });
    
    options.querySelectorAll('li').forEach(option => {
        option.addEventListener('click', () => {
            valueEl.textContent = option.textContent;
            options.querySelectorAll('li').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            shopDropdown.classList.remove('open');
            
            sortProducts(option.dataset.value);
        });
    });
    
    document.addEventListener('click', (e) => {
        if (!shopDropdown.contains(e.target)) {
            shopDropdown.classList.remove('open');
        }
    });
}

// ========== SORT PRODUCTS ==========
function sortProducts(sortBy) {
    let sorted = [...products];
    
    switch(sortBy) {
        case 'newest':
            sorted.reverse();
            break;
        case 'price-low':
            sorted.sort((a, b) => a.priceNew - b.priceNew);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.priceNew - a.priceNew);
            break;
        default:
            // Default order
            break;
    }
    
    renderProducts('allProducts', sorted);
}