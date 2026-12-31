// ========== PRODUCTS DATABASE ==========
const products = [
    {
        id: 1,
        name: "Swaggy Bros",
        image: "1.png",
        desc: "40M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: null,
        priceNew: 0.75,
        badge: "New",
        stock: 8,
        category: "steal-a-brainrot"
    },
    {
        id: 2,
        name: "Ketupat Ketpat",
        image: "2.png",
        desc: "35M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: null,
        priceNew: 0.50,
        badge: "New",
        stock: 6,
        category: "steal-a-brainrot"
    },
    {
        id: 3,
        name: "Fargrama And Chocrama",
        image: "3.png",
        desc: "100M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: 7.50,
        priceNew: 4.00,
        badge: "-46.67%",
        stock: 2,
        category: "steal-a-brainrot"
    },
    {
        id: 4,
        name: "Burguro And Fryur0",
        image: "4.png",
        desc: "150M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: null,
        priceNew: 1.50,
        badge: "New",
        stock: 5,
        category: "steal-a-brainrot"
    },
    {
        id: 5,
        name: "Cash Or Card",
        image: "5.png",
        desc: "100 M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: 3.0,
        priceNew: 1.5,
        badge: "-50%",
        stock: 2,
        bestseller: true,
        category: "steal-a-brainrot"
    },
    {
        id: 6,
        name: "Cerberus",
        image: "6.png",
        desc: "175M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: 6.0,
        priceNew: 3.0,
        badge: "-50%",
        stock: 5,
        category: "steal-a-brainrot"
    },
    {
        id: 7,
        name: "Spahetti Tualetti",
        image: "7.png",
        desc: "60M/s • Rare",
        fullDesc: "This Brainrot From the Secret Lucky Block.",
        priceOld: null,
        priceNew: 0.50,
        badge: null,
        stock: 6,
        category: "steal-a-brainrot"
    },
    {
        id: 8,
        name: "Dragon Caniloni",
        desc: "250M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: null,
        priceNew: 17,
        badge: "CHEAP",
        stock: 2,
        bestseller: true,
        category: "steal-a-brainrot"
    },
    {
        id: 9,
        name: "Grama And Madundung",
        desc: "50M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: 2.5,
        priceNew: 1.25,
        badge: "-50%",
        stock: 6,
        bestseller: true,
        category: "steal-a-brainrot"
    },
    {
        id: 10,
        name: "Hydra Dragon Caniloni",
        desc: "300M/s • Secret",
        fullDesc: "This Brainrot from Fuse Mcheine 2026.",
        priceOld: null,
        priceNew: 25.00,
        badge: "TITANIC",
        stock: 3,
        bestseller: true,
        category: "steal-a-brainrot"
    },
    {
        id: 11,
        name: "Foxini Lanterini",
        desc: "115M/s • Secret",
        fullDesc: "This Brainrot from Eid Celebrations.",
        priceOld: null,
        priceNew: 9.25,
        badge: "",
        stock: 1,
        bestseller: true,
        category: "steal-a-brainrot"
    },
    {
        id: 12,
        name: "Tralaledon",
        desc: "27.5M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: null,
        priceNew: 4.0,
        badge: "Rare",
        stock: 4,
        category: "steal-a-brainrot"
    },
    {
        id: 13,
        name: "La Ginger Sekola",
        desc: "75M/s • Secret",
        fullDesc: "This Brinrot getting it from the Festive Lucky Block with a 0.5% chance.",
        priceOld: null,
        priceNew: 1.0,
        badge: null,
        stock: 3,
        category: "steal-a-brainrot"
    },
    {
        id: 14,
        name: "Lavadorito Spinito",
        desc: "45M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: null,
        priceNew: 0.50,
        badge: "CHEAP",
        stock: 4,
        category: "steal-a-brainrot"
    },
    {
        id: 15,
        name: "Orcaledon",
        desc: "40M/s • Secret",
        fullDesc: "This brainrot spawn in the red carpet.",
        priceOld: null,
        priceNew: 1.0,
        badge: null,
        stock: 2,
        category: "steal-a-brainrot"
    },
    {
        id: 16,
        name: "Fishino Clownino",
        desc: "Cosmetic • Glowing effect",
        fullDesc: "This Brainrot from fishing Event.",
        priceOld: null,
        priceNew: 29.0,
        badge: null,
        stock: 1,
        category: "steal-a-brainrot"
    },
    {
        id: 17,
        name: "Guest 666",
        desc: "66.6M/s • Secret",
        fullDesc: "A colorful Rainbow Trail that follows you everywhere you move.",
        priceOld: null,
        priceNew: 5.0,
        badge: "NEW",
        stock: 3,
        bestseller: true,
        category: "steal-a-brainrot"
    },
    {
        id: 18,
        name: "Ginger Gerat",
        desc: "50 uses • x3 growth speed",
        fullDesc: "Mega pack of fertilizer that speeds up plant growth by 3x for 50 uses.",
        priceOld: null,
        priceNew: 5.99,
        badge: "HOT",
        stock: 45,
        category: "steal-a-brainrot"
    },
    {
        id: 19,
        name: "Capitano Moby",
        desc: "Permanent tool • x2 growth",
        fullDesc: "Permanent golden watering can that gives x2 growth speed to all plants.",
        priceOld: 18.00,
        priceNew: 11.99,
        badge: "-33%",
        stock: 15,
        category: "steal-a-brainrot"
    },
    {
        id: 20,
        name: "La Casa Boo",
        desc: "5 rare flowers • Instant",
        fullDesc: "Bundle of 5 fully grown rare flowers ready to be harvested for max profit.",
        priceOld: null,
        priceNew: 3.80,
        badge: "CHEAP",
        stock: 60,
        category: "steal-a-brainrot"
    },
    {
        id: 21,
        name: "Jolly Jolly Sahur",
        desc: "10 extra plots • Permanent",
        fullDesc: "Expand your garden with 10 extra premium plots permanently.",
        priceOld: 22.00,
        priceNew: 15.50,
        badge: null,
        stock: 20,
        category: "steal-a-brainrot"
    },
    {
        id: 22,
        name: "Rosetti Tualetti",
        desc: "24h boost • x5 sun",
        fullDesc: "24-hour sun boost that multiplies sun collection by 5x.",
        priceOld: null,
        priceNew: 2.50,
        badge: null,
        stock: 80,
        category: "steal-a-brainrot"
    },
    {
        id: 23,
        name: "Los Spaghettis",
        desc: "x10 pcs • Instant delivery",
        fullDesc: "Pack including x10 pcs of Secret Lucky Blocks might be with or without mutations.",
        priceOld: null,
        priceNew: 3.54,
        badge: null,
        stock: 19,
        category: "steal-a-brainrot"
    },
    {
        id: 24,
        name: "Celularcini Viciosini",
        desc: "x5 pcs • Mythic tier",
        fullDesc: "5 Mythic Lucky Blocks with guaranteed rare rewards inside.",
        priceOld: 12.00,
        priceNew: 8.99,
        badge: "MYTHIC",
        stock: 10,
        category: "steal-a-brainrot"
    },
    {
        id: 25,
        name: "Cooki and Milki",
        desc: "Permanent • x2 kick power",
        fullDesc: "Permanent Golden Kick Boost that doubles your kick power forever.",
        priceOld: null,
        priceNew: 14.20,
        badge: "HOT",
        stock: 12,
        category: "steal-a-brainrot"
    },
    {
        id: 26,
        name: "Los Puggies",
        desc: "x3 pcs • Ultra rare",
        fullDesc: "3 Ultra rare Rainbow Lucky Blocks with amazing chances for legendary items.",
        priceOld: 20.00,
        priceNew: 13.50,
        badge: "-33%",
        stock: 8,
        category: "steal-a-brainrot"
    },
    {
        id: 27,
        name: "Cloverat Clapat",
        desc: "7 days • x3 coins",
        fullDesc: "Get x3 coin multiplier for 7 days on all your kicks.",
        priceOld: null,
        priceNew: 4.80,
        badge: null,
        stock: 30,
        category: "steal-a-brainrot"
    },
    {
        id: 28,
        name: "Ketchuru and Musturu",
        desc: "Permanent VIP • Perks",
        fullDesc: "Permanent VIP gamepass with exclusive perks, boosts, and access to VIP-only areas.",
        priceOld: 25.00,
        priceNew: 17.99,
        badge: "VIP",
        stock: 15,
        category: "steal-a-brainrot"
    },
    {
        id: 29,
        name: "Money Money Puggy",
        desc: "x20 basic blocks",
        fullDesc: "Perfect starter pack with 20 basic lucky blocks to kick off your journey.",
        priceOld: null,
        priceNew: 1.99,
        badge: "CHEAP",
        stock: 100,
        category: "steal-a-brainrot"
    },
    {
        id: 30,
        name: "Popcuru and Fizzuru",
        desc: "Cosmetic aura • Divine tier",
        fullDesc: "Show off with the Divine Kick Aura - a stunning cosmetic effect for your character.",
        priceOld: null,
        priceNew: 9.50,
        badge: "NEW",
        stock: 18,
        category: "steal-a-brainrot"
    },
    {
        id: 31,
        name: "Chillin Chili",
        desc: "Rare accessory • Fly effect",
        fullDesc: "Phantom Wings give you the ability to fly with stunning ghostly trails.",
        priceOld: null,
        priceNew: 9.75,
        badge: "HOT",
        stock: 8,
        category: "steal-a-brainrot"
    },
    {
        id: 32,
        name: "Fragola La La La",
        desc: "100 grapes • Grow instantly",
        fullDesc: "Get 100 fully grown grapes instantly, perfect for quick profits.",
        priceOld: 8.00,
        priceNew: 5.20,
        badge: "-35%",
        stock: 40,
        category: "steal-a-brainrot"
    },
    {
        id: 33,
        name: "Festive 67",
        desc: "Perfect for night stealing",
        fullDesc: "Night Vision Goggles help you see clearly during night stealing missions.",
        priceOld: null,
        priceNew: 7.99,
        badge: "NEW",
        stock: 20,
        category: "steal-a-brainrot"
    },
    {
        id: 34,
        name: "Money Money Reindeer",
        desc: "24h • x3 speed",
        fullDesc: "24-hour Speed Boost Elixir that triples your character speed.",
        priceOld: null,
        priceNew: 3.50,
        badge: null,
        stock: 55,
        category: "steal-a-brainrot"
    },
    {
        id: 35,
        name: "Los Chicleteiras",
        desc: "Permanent • +50% capacity",
        fullDesc: "Permanent Golden Basket that increases carrying capacity by 50%.",
        priceOld: 15.00,
        priceNew: 10.99,
        badge: "-27%",
        stock: 12,
        category: "steal-a-brainrot"
    },
    {
        id: 36,
        name: "Tictac Sahur",
        desc: "Invisible for 30s",
        fullDesc: "Stealth Cloak that turns you invisible for 30 seconds - perfect for stealing.",
        priceOld: null,
        priceNew: 6.80,
        badge: "HOT",
        stock: 25,
        category: "steal-a-brainrot"
    },
    {
        id: 37,
        name: "Los Planitos",
        desc: "50 seeds • Rare variant",
        fullDesc: "50 Purple Grape Seeds - the rarest and most valuable grape variant.",
        priceOld: null,
        priceNew: 4.99,
        badge: null,
        stock: 35,
        category: "steal-a-brainrot"
    },
    {
        id: 38,
        name: "Rubrikiko",
        desc: "Tools + Seeds + Boosts",
        fullDesc: "Complete Farmer's Bundle including premium tools, rare seeds, and 3 boost potions.",
        priceOld: 30.00,
        priceNew: 19.99,
        badge: "BUNDLE",
        stock: 15,
        category: "steal-a-brainrot"
    },
    {
        id: 39,
        name: "Spooky and Pumpky",
        desc: "Digital code • Instant",
        fullDesc: "1000 Robux digital gift card code delivered instantly to your email.",
        priceOld: null,
        priceNew: 8.50,
        badge: "ROBUX",
        stock: 200,
        category: "steal-a-brainrot"
    },
    {
        id: 40,
        name: "Jelly Moby",
        desc: "Digital code • Instant",
        fullDesc: "2200 Robux digital gift card code delivered instantly to your email.",
        priceOld: null,
        priceNew: 17.99,
        badge: "ROBUX",
        stock: 150,
        category: "steal-a-brainrot"
    },
    {
        id: 41,
        name: "Sammyni Cakini",
        desc: "1 month • All perks",
        fullDesc: "Roblox Premium Membership for 1 month with all exclusive perks and monthly Robux.",
        priceOld: 12.00,
        priceNew: 9.99,
        badge: "PREMIUM",
        stock: 80,
        category: "steal-a-brainrot"
    },
    {
        id: 42,
        name: "Los Primos",
        desc: "Random rare item",
        fullDesc: "Mystery box containing a random rare item from any of our games. Great value!",
        priceOld: null,
        priceNew: 5.99,
        badge: "MYSTERY",
        stock: 40,
        category: "steal-a-brainrot"
    },
    {
        id: 43,
        name: "Los Bros",
        desc: "1 month • All perks",
        fullDesc: "Roblox Premium Membership for 1 month with all exclusive perks and monthly Robux.",
        priceOld: 12.00,
        priceNew: 9.99,
        badge: "PREMIUM",
        stock: 80,
        category: "steal-a-brainrot"
    },
    {
        id: 44,
        name: "Tang Tang Keletang",
        desc: "1 month • All perks",
        fullDesc: "Roblox Premium Membership for 1 month with all exclusive perks and monthly Robux.",
        priceOld: 12.00,
        priceNew: 9.99,
        badge: "PREMIUM",
        stock: 80,
        category: "steal-a-brainrot"
    },
    {
        id: 45,
        name: "La Secret Combinasion",
        desc: "1 month • All perks",
        fullDesc: "Roblox Premium Membership for 1 month with all exclusive perks and monthly Robux.",
        priceOld: 12.00,
        priceNew: 9.99,
        badge: "PREMIUM",
        stock: 80,
        category: "steal-a-brainrot"
    },
    {
        id: 46,
        name: "Celestial Pegasus",
        desc: "1 month • All perks",
        fullDesc: "Roblox Premium Membership for 1 month with all exclusive perks and monthly Robux.",
        priceOld: 12.00,
        priceNew: 9.99,
        badge: "PREMIUM",
        stock: 80,
        category: "steal-a-brainrot"
    },
    {
        id: 47,
        name: "Premium Membership 1M",
        desc: "1 month • All perks",
        fullDesc: "Roblox Premium Membership for 1 month with all exclusive perks and monthly Robux.",
        priceOld: 12.00,
        priceNew: 9.99,
        badge: "PREMIUM",
        stock: 80,
        category: "steal-a-brainrot"
    }
];

// ========== RENDER PRODUCTS ==========
function slugifyProductName(name) {
    return String(name || '')
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function getProductUrl(product) {
    return `/product?product=${encodeURIComponent(slugifyProductName(product.name))}`;
}

function renderProducts(containerId, productsList) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!productsList || productsList.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; opacity: 0.6;">
                <p style="font-size: 18px;">No products found</p>
            </div>
        `;
        return;
    }

    container.innerHTML = productsList.map((p, i) => `
        <a href="${getProductUrl(p)}"
           class="product-card"
           style="animation-delay:${i * 0.05}s">

            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}

            <div class="product-image">
                <img src="${productImage(p)}" alt="${p.name}">
            </div>

            <div class="product-info">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>

                <div class="product-footer">
                    <div class="product-price">
                        ${p.priceOld ? 
                            `<span class="price-old">JOD ${p.priceOld.toFixed(2)}</span>` 
                        : ''}
                        <span class="price-new">JD ${p.priceNew.toFixed(2)}</span>
                    </div>

                    <span class="product-stock ${p.stock < 5 ? 'low-stock' : ''}">
                        <span class="stock-dot"></span>
                        ${p.stock < 5 ? 'Low Stock' : p.stock + ' left'}
                    </span>
                </div>

                <button class="add-cart-btn"
                        onclick="addToCart(event, ${p.id})">
                    Add to Cart
                </button>
            </div>
        </a>
    `).join('');
}
// ========================================
// ✅ SYNC WITH ADMIN EDITS (Auto-load edits)
// ========================================
// ========================================
// ✅ SYNC WITH ADMIN EDITS (Method 2)
// ========================================
// نسخة من المنتجات الأصلية قبل أي تعديل
var PRISTINE_PRODUCTS = JSON.parse(JSON.stringify(products));
(function() {
    const editedProducts = localStorage.getItem('editedProducts');
    if (editedProducts) {
        try {
            const parsed = JSON.parse(editedProducts);
            if (parsed && parsed.length > 0) {
                // ✅ فرّغ array الأصلي
                products.length = 0;
                
                // ✅ ضيف كل المنتجات المعدلة
                parsed.forEach(p => products.push(p));
                
                console.log('✅ Synced ' + products.length + ' products from admin');
            }
        } catch (e) {
            console.error('❌ Sync error:', e);
        }
    }
})();
// ========== ADD TO CART ==========
function addToCart(event, productId) {
    event.preventDefault();
    event.stopPropagation();

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') updateCartCount();

    if (typeof showToast === 'function') {
        showToast(product);
    }

    const btn = event.currentTarget;
    const originalHTML = btn.innerHTML;
    btn.classList.add('added');
    btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span>Added!</span>
    `;
    setTimeout(() => {
        btn.classList.remove('added');
        btn.innerHTML = originalHTML;
    }, 1500);
}
