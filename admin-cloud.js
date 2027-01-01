// يربط لوحة الأدمن بقاعدة البيانات: الطلبات والزبائن من كل الأجهزة
(function () {
  var orders = [], banned = [], stop = [];
  var db = function () { return firebase.firestore(); };
  var esc = window.escapeAdminHtml;
  var fail = function (e) {
    console.error(e);
    alert('قاعدة البيانات: ' + e.code + '\nتأكد إنك أنشأت Firestore ونشرت القواعد (Rules).');
  };

  function users() {
    var map = {};
    orders.slice().reverse().forEach(function (o) { // من الأقدم للأحدث
      var u = map[o.userEmail] || (map[o.userEmail] = {
        id: Object.keys(map).length + 1, email: o.userEmail, registeredAt: o.createdAt, instagrams: [], robloxes: []
      });
      u.fullName = o.userName;
      if (u.instagrams.indexOf(o.instagram) < 0) u.instagrams.push(o.instagram);
      if (u.robloxes.indexOf(o.robloxUser) < 0) u.robloxes.push(o.robloxUser);
    });
    return Object.keys(map).map(function (k) {
      var u = map[k];
      u.status = u.instagrams.some(function (i) { return banned.indexOf(i) >= 0; }) ? 'banned' : 'active';
      return u;
    });
  }

  // اللوحة الأصلية بتقرأ من هدول، فبنخليهم يرجعوا بيانات قاعدة البيانات
  window.getAllOrders = function () { return orders.slice().reverse(); };
  window.getAllUsers = users;
  window.updateOrderStatus = function (id, status) {
    var o = orders.find(function (x) { return x.id === id; });
    if (o) o.status = status;
    db().collection('orders').doc(id).update({ status: status }).catch(fail);
  };
  window.deleteOrder = function (id) {
    db().collection('orders').doc(id).delete().catch(fail);
    orders = orders.filter(function (x) { return x.id !== id; });
  };

  function setBan(name, on) {
    var ref = db().collection('banned').doc(name);
    return (on ? ref.set({ at: firebase.firestore.FieldValue.serverTimestamp() }) : ref.delete()).catch(function (e) { fail(e); throw e; });
  }

  var originalViewOrder = window.viewOrder;
  window.viewOrder = function (id) {
    originalViewOrder(id);
    var o = orders.find(function (x) { return x.id === id; });
    if (!o) return;
    var mail = 'https://mail.google.com/mail/?view=cm&to=' + encodeURIComponent(o.userEmail) +
      '&su=' + encodeURIComponent('طلبك من Hyzen Shop');
    document.getElementById('orderModalBody').insertAdjacentHTML('beforeend',
      '<div style="margin-top:16px;line-height:2">Instagram: <a target="_blank" rel="noopener" href="https://instagram.com/' + encodeURIComponent(o.instagram) + '">' + esc(o.instagram) + '</a>' +
      '<br>Roblox: ' + esc(o.robloxUser) + (o.coupon ? '<br>Code: ' + esc(o.coupon) : '') +
      '<br><a target="_blank" rel="noopener" href="' + esc(mail) + '">إرسال إيميل</a></div>');
  };

  window.loadUsers = function () {
    var list = users();
    document.getElementById('usersTotalCount').textContent = list.length;
    document.getElementById('usersActiveCount').textContent = list.filter(function (u) { return u.status === 'active'; }).length;
    document.getElementById('usersBannedCount').textContent = list.filter(function (u) { return u.status === 'banned'; }).length;
    document.getElementById('usersTable').innerHTML = list.length ? list.reverse().map(function (u) {
      var mine = orders.filter(function (o) { return o.userEmail === u.email; });
      var total = mine.reduce(function (s, o) { return s + Number(o.total || 0); }, 0);
      return '<div class="table-row-data user-row" style="cursor:pointer" onclick="viewUser(' + u.id + ')">' +
        '<div style="color:var(--text-primary);font-weight:600">' + esc(u.fullName) + '</div>' +
        '<div>' + esc(u.email) + '</div><div>' + mine.length + '</div>' +
        '<div class="cell-price">' + formatAdminMoney(total) + '</div>' +
        '<div>' + esc(formatAdminDate(u.registeredAt)) + '</div>' +
        '<div><span class="status-badge-t ' + u.status + '">' + u.status + '</span></div>' +
        '<div class="actions-cell"><button class="action-btn" title="View">👁</button></div></div>';
    }).join('') : '<div class="empty-state">No users yet</div>';
  };

  window.viewUser = function (id) {
    var u = users().find(function (x) { return x.id === id; });
    if (!u) return;
    var mine = window.getAllOrders().filter(function (o) { return o.userEmail === u.email; }).reverse();
    var total = mine.reduce(function (s, o) { return s + Number(o.total || 0); }, 0);
    var body = document.getElementById('userModalBody');
    body.innerHTML = '<div class="user-detail-body">' +
      '<div><h3 class="user-details-name">' + esc(u.fullName) + '</h3><p class="user-details-email">' + esc(u.email) + '</p>' +
      '<p>Instagram: ' + esc(u.instagrams.join(', ')) + '<br>Roblox: ' + esc(u.robloxes.join(', ')) + '</p></div>' +
      '<div class="user-stats-row">' +
      '<div class="user-stat-mini"><div class="value">' + mine.length + '</div><div class="label">Total Orders</div></div>' +
      '<div class="user-stat-mini"><div class="value">' + formatAdminMoney(total) + '</div><div class="label">Orders Value</div></div></div>' +
      '<div class="user-orders-list">' + mine.map(function (o) {
        return '<div class="table-row-data" style="display:block">' +
          '<div>' + esc(formatAdminDate(o.createdAt)) + ' · <span class="status-badge-t ' + esc(o.status) + '">' + esc(o.status) + '</span></div>' +
          '<div>' + esc((o.items || []).map(function (i) { return i.name + ' × ' + i.quantity; }).join('، ')) + '</div>' +
          '<div class="cell-price">' + formatAdminMoney(o.total) + '</div></div>';
      }).join('') + '</div>' +
      '<button class="filter-tab" id="banUser">' + (u.status === 'banned' ? 'إلغاء الحظر' : 'حظر حساب الإنستا') + '</button></div>';
    body.querySelector('#banUser').onclick = function () {
      var on = u.status !== 'banned';
      hyzenAsk(on ? 'تحظر هذا الزبون؟' : 'تلغي الحظر؟').then(function (yes) {
        if (!yes) return;
        u.instagrams.forEach(function (i) { setBan(i, on); });
        closeUserModal();
      });
    };
    document.getElementById('userModal').classList.add('show');
  };

  // صندوق حسابات الإنستا المحظورة داخل صفحة Users
  var panel = document.createElement('div');
  panel.style.cssText = 'margin-bottom:20px';
  panel.innerHTML = '<h4 dir="rtl">حسابات الإنستا المحظورة</h4>' +
    '<input id="banName" placeholder="instagram username" style="padding:10px;border-radius:10px;border:1px solid #555;background:transparent;color:inherit"> ' +
    '<button class="filter-tab" id="banAdd">حظر</button><div id="banList" style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px"></div>';
  var page = document.getElementById('page-users');
  page.insertBefore(panel, page.firstChild);
  var input = panel.querySelector('#banName');
  function note(text) {
    var n = document.createElement('div');
    n.dir = 'rtl';
    n.textContent = text;
    n.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);z-index:9500;background:#15803d;color:#fff;padding:14px 22px;border-radius:14px;font-weight:700';
    document.body.appendChild(n);
    setTimeout(function () { n.remove(); }, 3500);
  }
  function banTyped() {
    var name = input.value.trim().replace(/^@/, '').toLowerCase();
    if (!name) return true;
    if (!/^[a-z0-9._]{1,30}$/.test(name) || !/[a-z0-9]/.test(name)) { alert('اسم غير صحيح'); return false; }
    setBan(name, true).then(function () { note('تم الحظر ✓ @' + name); });
    input.value = '';
    return true;
  }

  // صفحة كل المحظورين، مرقّمة من 1
  var pageView = document.createElement('div');
  pageView.dir = 'rtl';
  pageView.style.cssText = 'position:fixed;inset:0;z-index:4000;background:#0a0a0a;color:#fff;overflow-y:auto;padding:24px 16px 90px;display:none';
  document.body.appendChild(pageView);
  function drawBanned() {
    pageView.innerHTML = '<div style="max-width:600px;margin:auto"><button class="filter-tab" data-back>رجوع</button><h2>المحظورين (' + banned.length + ')</h2><div data-list></div></div>';
    pageView.querySelector('[data-back]').onclick = function () { pageView.style.display = 'none'; };
    var list = pageView.querySelector('[data-list]');
    if (!banned.length) list.textContent = 'ما في حسابات محظورة.';
    banned.forEach(function (name, i) {
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:12px;align-items:center;padding:14px;border-bottom:1px solid #222';
      var num = document.createElement('b'); num.textContent = (i + 1) + '.';
      var who = document.createElement('span'); who.dir = 'ltr'; who.style.flex = '1'; who.style.textAlign = 'right'; who.textContent = '@' + name;
      var off = document.createElement('button'); off.className = 'filter-tab'; off.textContent = 'إلغاء الحظر';
      off.onclick = function () { hyzenAsk('تلغي حظر ' + name + '؟').then(function (yes) { if (yes) setBan(name, false); }); };
      row.append(num, who, off);
      list.appendChild(row);
    });
  }
  function openBanned() { drawBanned(); pageView.style.display = 'block'; }
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); banTyped(); } });
  panel.querySelector('#banAdd').onclick = function () { if (banTyped()) openBanned(); };

  function refresh() {
    var list = panel.querySelector('#banList');
    list.textContent = '';
    banned.forEach(function (name) {
      var b = document.createElement('button');
      b.className = 'filter-tab';
      b.textContent = name + ' ✕';
      b.onclick = function () { hyzenAsk('تلغي حظر ' + name + '؟').then(function (yes) { if (yes) setBan(name, false); }); };
      list.appendChild(b);
    });
    if (pageView.style.display === 'block') drawBanned();
    loadDashboard(); loadOrders(); loadUsers();
  }

  // ===== المنتجات: بتنحفظ بقاعدة البيانات عشان يشوفها كل الزوار =====
  var base = JSON.parse(JSON.stringify(window.PRISTINE_PRODUCTS || []));
  var current = null; // القائمة المحفوظة حالياً (null = لسا ما وصلت)
  var localSave = window.saveProducts;

  function merge(changes) {
    var list = JSON.parse(JSON.stringify(base));
    changes.forEach(function (p) {
      var i = list.findIndex(function (x) { return x.id === p.id; });
      if (p.deleted) { if (i >= 0) list.splice(i, 1); }
      else if (i >= 0) list[i] = p;
      else list.push(p);
    });
    return list;
  }
  function put(p) {
    db().collection('products').doc(String(p.id)).set({ json: JSON.stringify(p) }).catch(fail);
  }
  function pushChanges(list, old) {
    list.forEach(function (p) {
      var before = old.find(function (x) { return x.id === p.id; });
      if (!before || JSON.stringify(before) !== JSON.stringify(p)) put(p);
    });
    old.forEach(function (p) {
      if (!list.some(function (x) { return x.id === p.id; })) put({ id: p.id, deleted: true });
    });
  }
  window.saveProducts = function (list) {
    localSave(list);
    if (!current) return;
    pushChanges(list, current);
    current = JSON.parse(JSON.stringify(list));
  };

  function watchProducts() {
    var first = true;
    return db().collection('products').onSnapshot(function (s) {
      var changes = s.docs.map(function (d) { return JSON.parse(d.data().json); });
      var local = JSON.parse(localStorage.getItem('editedProducts') || 'null');
      current = merge(changes);
      // أول مرة: ارفع التعديلات اللي كانت محفوظة على هذا الجهاز بس
      if (first && !changes.length && local && local.length) {
        pushChanges(local, current);
        current = local;
      }
      first = false;
      localSave(current);
      loadProducts(); loadDashboard();
    }, fail);
  }

  // اختيار صورة من الجهاز (بتتصغر وبتنحفظ مع المنتج)
  document.getElementById('prodFile').addEventListener('change', function () {
    var file = this.files[0];
    if (!file) return;
    var img = new Image();
    img.onload = function () {
      var k = Math.min(1, 450 / Math.max(img.width, img.height));
      var cv = document.createElement('canvas');
      cv.width = img.width * k; cv.height = img.height * k;
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      document.getElementById('prodImage').value = cv.toDataURL('image/jpeg', 0.8);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  });

  window.getHyzenFirebaseAuth().onAuthStateChanged(function (user) {
    stop.forEach(function (f) { f(); }); stop = [];
    if (!user || ['bakreno20116@gmail.com', 'robloxstore2012795@gmail.com'].indexOf(user.email) < 0 || !user.emailVerified) return;
    stop.push(db().collection('orders').orderBy('createdAt', 'desc').limit(500).onSnapshot(function (s) {
      orders = s.docs.map(function (d) {
        var o = d.data();
        o.id = d.id;
        o.createdAt = (o.createdAt ? o.createdAt.toDate() : new Date()).toISOString();
        return o;
      });
      refresh();
    }, fail));
    current = null;
    stop.push(watchProducts());
    stop.push(db().collection('banned').onSnapshot(function (s) {
      banned = s.docs.map(function (d) { return d.id; });
      refresh();
    }, fail));
  });
})();
