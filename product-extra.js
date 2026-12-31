// خيارات Brainrot + صور متعددة + ملاحظة الزبون
(function () {
  if (typeof product === 'undefined' || !product) return;
  var ar = localStorage.getItem('lang') === 'ar';
  var VARS = [['base', 'Base'], ['gold', 'Gold'], ['diamond', 'Diamond'], ['rainbow', 'Rainbow'], ['yinyang', 'Yin Yang'], ['radioactive', 'Radioactive']];
  var addBtn = document.getElementById('addCartBtn'), buyBtn = document.getElementById('buyNowBtn');
  if (!addBtn) return;
  var chosen = null;
  var hasVars = product.category === 'steal-a-brainrot';
  var stockOf = function (k) { var v = product.variants && product.variants[k]; return v === undefined || v === null ? Infinity : v; };

  var box = document.createElement('div');
  box.className = 'px-box';
  if (hasVars) {
    box.innerHTML = '<p class="px-title">' + (ar ? 'اختار النوع' : 'Choose type') + '</p><div class="px-vars">' + VARS.map(function (v) {
      var out = stockOf(v[0]) <= 0;
      return '<button type="button" data-v="' + v[0] + '" class="' + (out ? 'out' : '') + '"' + (out ? ' disabled' : '') + '><img src="/var-' + v[0] + '.png" alt=""><span>' + v[1] + '</span><i></i></button>';
    }).join('') + '</div>';
  }
  box.insertAdjacentHTML('beforeend', '<label class="px-title" for="pxNote">' + (ar ? 'بدك إشي؟ ملاحظاتك' : 'Your notes') + '</label><textarea id="pxNote" maxlength="200" rows="3"></textarea><p class="px-error" role="alert"></p>');
  var actions = addBtn.parentElement;
  actions.parentElement.insertBefore(box, actions);
  box.querySelectorAll('[data-v]').forEach(function (b) {
    b.onclick = function () {
      chosen = b.dataset.v;
      box.querySelectorAll('[data-v]').forEach(function (x) { x.classList.toggle('on', x === b); });
      box.querySelector('.px-error').textContent = '';
    };
  });

  function add() {
    var error = box.querySelector('.px-error');
    if (hasVars && !chosen) { error.textContent = ar ? 'اختار النوع أول.' : 'Choose a type first.'; return false; }
    var note = box.querySelector('#pxNote').value.trim();
    var name = product.name + (chosen ? ' [' + VARS.filter(function (v) { return v[0] === chosen; })[0][1] + ']' : '') +
      (note ? ' — ملاحظة: ' + note.replace(/[<>&"']/g, ' ') : '');
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    var line = cart.find(function (i) { return i.name === name; });
    if (line) {
      if (line.quantity >= stockOf(chosen)) { error.textContent = ar ? 'ما ضل كمية أكثر.' : 'No more in stock.'; return false; }
      line.quantity += 1;
    } else {
      cart.push({ id: Date.now(), productId: product.id, name: name, desc: product.desc, priceNew: product.priceNew, image: product.image || product.id + '.png', quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') updateCartCount();
    return true;
  }
  // بنشيل الأزرار القديمة ونحط نسخ جديدة بتاخد النوع والملاحظة
  function replace(btn, fn) { if (!btn) return; var copy = btn.cloneNode(true); btn.replaceWith(copy); copy.onclick = function () { fn(copy); }; }
  replace(addBtn, function (b) {
    if (!add()) return;
    var old = b.innerHTML; b.innerHTML = ar ? 'انضاف ✓' : 'Added ✓';
    setTimeout(function () { b.innerHTML = old; }, 1500);
  });
  replace(buyBtn, function () { if (add()) location.href = '/cart?checkout=1'; });

  // ===== صور متعددة =====
  var ids = product.gallery || [];
  var visual = document.getElementById('visualBox');
  if (!ids.length || !visual) return;
  var API = 'https://firestore.googleapis.com/v1/projects/' + window.HYZEN_PROJECT + '/databases/(default)/documents/gallery/';
  Promise.all(ids.map(function (id) {
    return fetch(API + id + '?key=' + window.HYZEN_KEY).then(function (r) { return r.json(); })
      .then(function (d) { return d.fields.src.stringValue; }).catch(function () { return null; });
  })).then(function (list) {
    var all = [productImage(product)].concat(list.filter(Boolean));
    var wrap = document.createElement('div');
    wrap.className = 'px-gallery';
    wrap.innerHTML = '<div class="px-track" dir="ltr"></div><button type="button" class="px-prev">‹</button><button type="button" class="px-next">›</button><div class="px-dots" dir="ltr"></div>';
    var track = wrap.querySelector('.px-track'), dots = wrap.querySelector('.px-dots'), now = 0;
    all.forEach(function (src) {
      var img = document.createElement('img'); img.src = src; img.alt = product.name; track.appendChild(img);
      dots.appendChild(document.createElement('i'));
    });
    function paint() {
      [].forEach.call(dots.children, function (d, i) {
        var far = Math.abs(i - now);
        d.className = far === 0 ? 'big' : far === 1 ? 'mid' : far === 2 ? 'small' : 'hide';
      });
    }
    function go(i) { track.scrollTo({ left: Math.max(0, Math.min(all.length - 1, i)) * track.clientWidth, behavior: 'smooth' }); }
    track.onscroll = function () { now = Math.round(track.scrollLeft / track.clientWidth); paint(); };
    wrap.querySelector('.px-prev').onclick = function () { go(now - 1); };
    wrap.querySelector('.px-next').onclick = function () { go(now + 1); };
    visual.parentElement.insertBefore(wrap, visual);
    visual.style.display = 'none';
    paint();
  });
})();
