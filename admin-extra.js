// الأدمن: كمية كل نوع + صور إضافية للمنتج
(function () {
  var VARS = [['base', 'Base'], ['gold', 'Gold'], ['diamond', 'Diamond'], ['rainbow', 'Rainbow'], ['yinyang', 'Yin Yang'], ['radioactive', 'Radioactive']];
  var form = document.getElementById('productForm');
  var keep = [], added = [], removed = [], pending = null;
  var panel = document.createElement('div');
  panel.dir = 'rtl';
  panel.innerHTML = '<div id="axVars"><p>كمية كل نوع (0 = خالص، فاضي = متوفر)</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">' +
    VARS.map(function (v) { return '<label>' + v[1] + '<input type="number" min="0" data-ax="' + v[0] + '" style="width:100%"></label>'; }).join('') +
    '</div></div><p>صور إضافية (بتقدر تختار كتير مع بعض)</p><input type="file" id="axFiles" accept="image/*" multiple><div id="axThumbs" style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0"></div>';
  form.insertBefore(panel, form.querySelector('[type=submit]').closest('.modal-actions, .form-actions') || form.lastElementChild);
  var category = document.getElementById('prodCategory'), thumbs = panel.querySelector('#axThumbs');
  function toggle() { panel.querySelector('#axVars').style.display = category.value === 'steal-a-brainrot' ? '' : 'none'; }
  category.addEventListener('change', toggle);

  function draw() {
    thumbs.textContent = '';
    keep.map(function (id, i) { return { label: 'صورة ' + (i + 1), drop: function () { removed.push(id); keep.splice(i, 1); } }; })
      .concat(added.map(function (src, i) { return { src: src, drop: function () { added.splice(i, 1); } }; }))
      .forEach(function (item) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'filter-tab';
        if (item.src) { var img = new Image(); img.src = item.src; img.style.height = '48px'; b.appendChild(img); }
        b.appendChild(document.createTextNode((item.label || '') + ' ✕'));
        b.onclick = function () { item.drop(); draw(); };
        thumbs.appendChild(b);
      });
  }

  var originalOpen = window.openProductModal;
  window.openProductModal = function (id) {
    originalOpen(id);
    var p = id ? getStoredProducts().find(function (x) { return x.id === id; }) : null;
    keep = ((p && p.gallery) || []).slice(); added = []; removed = []; pending = null;
    panel.querySelectorAll('[data-ax]').forEach(function (input) {
      var v = p && p.variants ? p.variants[input.dataset.ax] : null;
      input.value = v === null || v === undefined ? '' : v;
    });
    panel.querySelector('#axFiles').value = '';
    toggle(); draw();
  };

  panel.querySelector('#axFiles').addEventListener('change', function () {
    Array.prototype.forEach.call(this.files, function (file) {
      var img = new Image();
      img.onload = function () {
        var k = Math.min(1, 700 / Math.max(img.width, img.height));
        var cv = document.createElement('canvas');
        cv.width = img.width * k; cv.height = img.height * k;
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        added.push(cv.toDataURL('image/jpeg', 0.75));
        URL.revokeObjectURL(img.src);
        draw();
      };
      img.src = URL.createObjectURL(file);
    });
    this.value = '';
  });

  // قبل ما يشتغل حفظ اللوحة الأصلي
  document.addEventListener('submit', function (e) {
    if (e.target !== form) return;
    var variants = {};
    if (category.value === 'steal-a-brainrot') {
      panel.querySelectorAll('[data-ax]').forEach(function (input) { if (input.value !== '') variants[input.dataset.ax] = Math.max(0, parseInt(input.value, 10) || 0); });
    }
    var db = firebase.firestore();
    var fail = function (err) { alert('الصورة ما انحفظت: ' + err.code); };
    var newIds = added.map(function (src) {
      var ref = db.collection('gallery').doc();
      ref.set({ src: src }).catch(fail);
      return ref.id;
    });
    removed.forEach(function (id) { db.collection('gallery').doc(id).delete().catch(fail); });
    pending = { id: parseInt(document.getElementById('productId').value, 10), extra: { variants: variants, gallery: keep.concat(newIds) } };
  }, true);

  var save = window.saveProducts;
  window.saveProducts = function (list) {
    if (pending) {
      var target = pending.id ? list.find(function (p) { return p.id === pending.id; }) : list[list.length - 1];
      if (target) Object.assign(target, pending.extra);
      pending = null;
    }
    save(list);
  };
})();

// شريط الحالة: هل التغييرات عم توصل للزبائن؟
(function () {
  var bar = document.createElement('div');
  bar.dir = 'rtl';
  bar.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:5000;padding:12px;text-align:center;font-weight:700;color:#fff;background:#555';
  bar.textContent = 'جاري فحص الاتصال…';
  document.body.appendChild(bar);
  function show(color, text) { bar.style.background = color; bar.textContent = text; }
  window.getHyzenFirebaseAuth().onAuthStateChanged(function (user) {
    var owners = ['bakreno20116@gmail.com', 'robloxstore2012795@gmail.com'];
    if (!user || owners.indexOf(user.email) < 0 || !user.emailVerified) {
      return show('#b91c1c', 'التغييرات ما بتوصل للزبائن: أنت داخل بـ ' + (user ? user.email : 'بدون حساب Firebase') + '. اطلع وادخل بزر Google بإيميل الأدمن.');
    }
    var ref = firebase.firestore().collection('gallery').doc('connection-check');
    ref.set({ src: '' }).then(function () {
      show('#15803d', 'متصل ✓ التغييرات بتوصل لكل الزبائن (' + user.email + ')');
      ref.delete();
      setTimeout(function () { bar.remove(); }, 6000);
    }).catch(function (e) {
      show('#b91c1c', 'التغييرات ما بتوصل للزبائن (' + e.code + '): انشر ملف firestore.rules الجديد على Firebase.');
    });
  });
})();

// نافذة التأكيد (نعم / لا) للوحة الأدمن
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
