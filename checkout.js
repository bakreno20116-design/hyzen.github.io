// خطوات الدفع (3 خطوات)
(function () {
  // ===== عدّل هون =====
  var COUPONS = {
    // 'CODE10': 10,          // كود الخصم : نسبة الخصم %
  };
  // ====================

  var ar = false;
  try { ar = localStorage.getItem('lang') === 'ar'; } catch (e) {}
  function t(en, a) { return ar ? a : en; }
  function get(k) { return localStorage.getItem(k) || ''; }
  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var box, step, data;

  function totals() {
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    var subtotal = cart.reduce(function (s, i) { return s + i.priceNew * i.quantity; }, 0);
    var discount = subtotal * (COUPONS[data.coupon] || 0) / 100;
    var tax = (subtotal - discount) * 0.05;
    return { cart: cart, subtotal: subtotal, discount: discount, tax: tax, total: subtotal - discount + tax };
  }

  function close() {
    box.remove(); box = null;
    document.body.style.overflow = '';
  }

  window.handleCheckout = function () {
    if (!JSON.parse(localStorage.getItem('cart') || '[]').length) return;
    if (get('isLoggedIn') !== 'true' || !get('userEmail')) {
      location.href = '/sign-in?redirect=' + encodeURIComponent('/cart?checkout=1');
      return;
    }
    if (box) return;
    var auth = window.getHyzenFirebaseAuth && window.getHyzenFirebaseAuth();
    if (!auth || !firebase.firestore) { alert(t('Checkout is unavailable, try again later.', 'الدفع مش متاح هلأ، جرّب بعدين.')); return; }
    if (!auth.currentUser) {
      location.href = '/sign-in?redirect=' + encodeURIComponent('/cart?checkout=1');
      return;
    }
    step = 1;
    data = { roblox: get('robloxUser'), insta: get('instaUser'), coupon: '' };
    box = document.createElement('div');
    box.className = 'co-overlay';
    document.body.appendChild(box);
    document.body.style.overflow = 'hidden';
    draw();
  };

  function row(label, value, cls) {
    return '<div class="co-row ' + (cls || '') + '"><span>' + label + '</span><span dir="ltr">' + value + '</span></div>';
  }

  function draw(error) {
    var s = totals(), body = '';
    var names = [t('Account', 'حسابك'), t('Payment', 'الدفع'), t('Confirm', 'التأكيد')];

    if (step === 1) {
      body = row(t('Email', 'الإيميل'), esc(get('userEmail'))) +
        '<label>' + t('Your Roblox username', 'اسم حسابك في Roblox') +
        '<input id="coRoblox" dir="ltr" autocomplete="off" value="' + esc(data.roblox) + '"></label>' +
        '<label>' + t('Your Instagram username', 'حسابك على الإنستا') +
        '<input id="coInsta" dir="ltr" autocomplete="off" autocapitalize="none" placeholder="username" value="' + esc(data.insta) + '"></label>';
    }
    if (step === 2) {
      body = '<div class="co-method"><b>CliQ</b><p>' +
        t('We will contact you with the payment details.', 'رح نتواصل معك ونبعتلك تفاصيل الدفع.') + '</p></div>' +
        '<div class="co-coupon"><input id="coCode" dir="ltr" placeholder="' + t('Discount code', 'كود الخصم') + '" value="' + esc(data.coupon) + '">' +
        '<button type="button" id="coApply">' + t('Apply', 'تطبيق') + '</button></div>' +
        row(t('Total', 'المجموع'), 'JOD ' + s.total.toFixed(2), 'co-total');
    }
    if (step === 3) {
      body = s.cart.map(function (i) {
          return row(esc(i.name) + ' × ' + Number(i.quantity), 'JOD ' + (i.priceNew * i.quantity).toFixed(2));
        }).join('') +
        row(t('Subtotal', 'المجموع الفرعي'), 'JOD ' + s.subtotal.toFixed(2)) +
        (s.discount ? row(t('Discount', 'الخصم'), '- JOD ' + s.discount.toFixed(2)) : '') +
        row(t('Tax (5%)', 'الضريبة (5%)'), 'JOD ' + s.tax.toFixed(2)) +
        row(t('Total', 'المجموع'), 'JOD ' + s.total.toFixed(2), 'co-total');
    }

    box.innerHTML = '<div class="co-panel" role="dialog" aria-modal="true" dir="' + (ar ? 'rtl' : 'ltr') + '">' +
      '<button type="button" class="co-close" aria-label="Close">×</button>' +
      '<ol class="co-steps">' + names.map(function (n, i) {
        return '<li class="' + (i + 1 <= step ? 'on' : '') + '"><i>' + (i + 1) + '</i>' + n + '</li>';
      }).join('') + '</ol>' + body +
      '<p class="co-error" role="alert">' + (error || '') + '</p>' +
      '<div class="co-actions">' +
      (step > 1 ? '<button type="button" class="co-back">' + t('Back', 'رجوع') + '</button>' : '') +
      '<button type="button" class="co-next">' + (step === 3 ? t('Confirm order', 'تأكيد الطلب') : t('Next', 'التالي')) + '</button></div></div>';

    box.querySelector('.co-close').onclick = close;
    var back = box.querySelector('.co-back');
    if (back) back.onclick = function () { save(); step--; draw(); };
    box.querySelector('.co-next').onclick = next;
    var apply = box.querySelector('#coApply');
    if (apply) apply.onclick = function () {
      save();
      var code = box.querySelector('#coCode').value.trim().toUpperCase();
      data.coupon = COUPONS.hasOwnProperty(code) ? code : '';
      draw(data.coupon || !code ? '' : t('This code is not valid.', 'الكود غير صحيح.'));
    };
  }

  function save() {
    var r = box.querySelector('#coRoblox'), g = box.querySelector('#coInsta');
    if (r) data.roblox = r.value.trim();
    if (g) data.insta = g.value.trim().replace(/^@/, '').toLowerCase();
  }

  function db() { return firebase.firestore(); }
  var blockedText = function () { return t('This Instagram account cannot place orders.', 'هذا الحساب ما بقدر يطلب.'); };
  var failText = function (e) { return t('Something went wrong. Please try again.', 'صار خطأ، جرّب مرة ثانية.') + (e && e.code ? ' (' + e.code + ')' : ''); };

  function next() {
    save();
    if (step === 1) {
      if (!data.roblox) return draw(t('Enter your Roblox username.', 'اكتب اسم حسابك في Roblox.'));
      if (!/^[a-z0-9._]{1,30}$/.test(data.insta) || !/[a-z0-9]/.test(data.insta)) {
        return draw(t('Enter a valid Instagram username.', 'اكتب اسم إنستا صحيح.'));
      }
      var mine = box;
      return db().collection('banned').doc(data.insta).get().then(function (doc) {
        if (box !== mine) return;
        if (doc.exists) return draw(blockedText());
        step = 2; draw();
      }).catch(function (e) { console.error(e); if (box === mine) draw(failText(e)); });
    }
    if (step === 2) { step = 3; return draw(); }
    confirmOrder();
  }

  function confirmOrder() {
    var s = totals(), user = firebase.auth().currentUser, btn = box.querySelector('.co-next'), mine = box;
    if (!s.cart.length || !user) return draw(failText());
    btn.disabled = true;
    var ref = db().collection('orders').doc();
    var order = {
      uid: user.uid, userEmail: user.email, userName: (user.displayName || 'User').slice(0, 80),
      instagram: data.insta, robloxUser: data.roblox.slice(0, 40),
      items: s.cart.map(function (i) { return { id: i.id, name: i.name, quantity: i.quantity, priceNew: i.priceNew }; }),
      subtotal: s.subtotal, discount: s.discount, coupon: data.coupon, tax: s.tax, total: s.total,
      paymentMethod: 'CliQ', status: 'pending',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    ref.set(order).then(function () {
      localStorage.setItem('robloxUser', data.roblox);
      localStorage.setItem('instaUser', data.insta);
      if (typeof createOrder === 'function') {
        var copy = JSON.parse(JSON.stringify(order));
        delete copy.createdAt;
        createOrder(copy);
      }
      localStorage.removeItem('cart');
      if (box !== mine) return location.reload();
      box.innerHTML = '<div class="co-panel" dir="' + (ar ? 'rtl' : 'ltr') + '">' +
        '<h2>' + t('Order received', 'وصلنا طلبك') + '</h2>' +
        '<p>' + t('We will contact you as soon as possible by email or Instagram.', 'سيتم التواصل معك في أقرب وقت على الإيميل أو الإنستا.') + '</p>' +
        '<div class="co-actions"><a class="co-next" href="/my-orders">' + t('My orders', 'طلباتي') + '</a></div></div>';
    }).catch(function (e) {
      console.error(e);
      if (box === mine) draw(failText(e));
    });
  }
})();
