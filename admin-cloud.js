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
    (on ? ref.set({ at: firebase.firestore.FieldValue.serverTimestamp() }) : ref.delete()).catch(fail);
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
      if (!confirm(on ? 'تحظر هذا الزبون؟' : 'تلغي الحظر؟')) return;
      u.instagrams.forEach(function (i) { setBan(i, on); });
      closeUserModal();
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
  panel.querySelector('#banAdd').onclick = function () {
    var input = panel.querySelector('#banName');
    var name = input.value.trim().replace(/^@/, '').toLowerCase();
    if (!/^[a-z0-9._]{1,30}$/.test(name) || !/[a-z0-9]/.test(name)) return alert('اسم غير صحيح');
    setBan(name, true);
    input.value = '';
  };

  function refresh() {
    var list = panel.querySelector('#banList');
    list.textContent = '';
    banned.forEach(function (name) {
      var b = document.createElement('button');
      b.className = 'filter-tab';
      b.textContent = name + ' ✕';
      b.onclick = function () { if (confirm('تلغي حظر ' + name + '؟')) setBan(name, false); };
      list.appendChild(b);
    });
    loadDashboard(); loadOrders(); loadUsers();
  }

  window.getHyzenFirebaseAuth().onAuthStateChanged(function (user) {
    stop.forEach(function (f) { f(); }); stop = [];
    if (!user || user.email !== 'bakreno20116@gmail.com' || !user.emailVerified) return;
    stop.push(db().collection('orders').orderBy('createdAt', 'desc').limit(500).onSnapshot(function (s) {
      orders = s.docs.map(function (d) {
        var o = d.data();
        o.id = d.id;
        o.createdAt = (o.createdAt ? o.createdAt.toDate() : new Date()).toISOString();
        return o;
      });
      refresh();
    }, fail));
    stop.push(db().collection('banned').onSnapshot(function (s) {
      banned = s.docs.map(function (d) { return d.id; });
      refresh();
    }, fail));
  });
})();
