(function () {
  var auth = window.getHyzenFirebaseAuth();
  var db = firebase.firestore();
  var msg = document.getElementById('msg'), list = document.getElementById('list');
  var orders = [], banned = [], tab = 'orders', openUser = null;

  // كل النصوص بتنضاف بـ textContent حتى ما يقدر زبون يحقن كود
  function el(tag, text, cls) {
    var n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }
  function button(text, fn) { var b = el('button', text); b.onclick = fn; return b; }
  function fail(e) { console.error(e); msg.textContent = 'صار خطأ: ' + e.message; }

  function orderCard(o) {
    var c = el('div', '', 'card');
    var date = o.createdAt ? o.createdAt.toDate().toLocaleString('ar-JO') : '';
    [date + ' | ' + (o.status === 'done' ? 'تم التسليم' : 'بانتظار'),
     o.userName + ' | ' + o.userEmail,
     'إنستا: ' + o.instagram + ' | Roblox: ' + o.robloxUser,
     (o.items || []).map(function (i) { return i.name + ' × ' + i.quantity; }).join('، '),
     'المجموع: ' + Number(o.total).toFixed(2) + ' JOD' + (o.coupon ? ' | كود: ' + o.coupon : '')
    ].forEach(function (line) { c.appendChild(el('div', line)); });

    var row = el('div', '', 'row');
    var mail = el('a', 'إرسال إيميل', 'btn');
    mail.target = '_blank';
    mail.href = 'https://mail.google.com/mail/?view=cm&to=' + encodeURIComponent(o.userEmail) +
      '&su=' + encodeURIComponent('طلبك من Hyzen Shop') +
      '&body=' + encodeURIComponent('مرحبا ' + o.userName + '،\nوصلنا طلبك بقيمة ' + Number(o.total).toFixed(2) + ' دينار.\n');
    var ig = el('a', 'فتح الإنستا', 'btn');
    ig.target = '_blank';
    ig.href = 'https://instagram.com/' + encodeURIComponent(o.instagram);
    row.append(mail, ig,
      button(o.status === 'done' ? 'رجّعه بانتظار' : 'تم التسليم', function () {
        db.collection('orders').doc(o.id).update({ status: o.status === 'done' ? 'pending' : 'done' }).catch(fail);
      }),
      button('حظر الإنستا', function () {
        if (confirm('تحظر ' + o.instagram + '؟')) ban(o.instagram);
      }));
    c.appendChild(row);
    return c;
  }

  function ban(name) {
    db.collection('banned').doc(name).set({ at: firebase.firestore.FieldValue.serverTimestamp() }).catch(fail);
  }

  function draw() {
    list.textContent = '';
    if (tab === 'orders') orders.forEach(function (o) { list.appendChild(orderCard(o)); });

    if (tab === 'users') {
      var users = {};
      orders.forEach(function (o) { (users[o.userEmail] = users[o.userEmail] || []).push(o); });
      Object.keys(users).forEach(function (email) {
        var mine = users[email];
        var total = mine.reduce(function (s, o) { return s + Number(o.total); }, 0);
        list.appendChild(button(email + ' | ' + mine.length + ' طلب | ' + total.toFixed(2) + ' JOD', function () {
          openUser = openUser === email ? null : email; draw();
        }));
        list.appendChild(el('br'));
        if (openUser === email) mine.forEach(function (o) { list.appendChild(orderCard(o)); });
      });
    }

    if (tab === 'banned') {
      var form = el('div', '', 'row'), input = el('input');
      input.placeholder = 'اسم حساب الإنستا';
      input.dir = 'ltr';
      form.append(input, button('حظر', function () {
        var name = input.value.trim().replace(/^@/, '').toLowerCase();
        if (!/^[a-z0-9._]{1,30}$/.test(name) || !/[a-z0-9]/.test(name)) return alert('اسم غير صحيح');
        ban(name);
      }));
      list.appendChild(form);
      banned.forEach(function (name) {
        var c = el('div', name + ' ', 'card');
        c.appendChild(button('إلغاء الحظر', function () { db.collection('banned').doc(name).delete().catch(fail); }));
        list.appendChild(c);
      });
    }
    if (!list.childNodes.length) list.textContent = 'ما في إشي لسا.';
  }

  document.querySelectorAll('[data-tab]').forEach(function (b) {
    b.onclick = function () {
      tab = b.dataset.tab;
      document.querySelectorAll('[data-tab]').forEach(function (x) { x.classList.toggle('on', x === b); });
      draw();
    };
  });

  var stop = [];
  auth.onAuthStateChanged(function (user) {
    stop.forEach(function (f) { f(); }); stop = [];
    var ok = user && user.email === 'bakreno20116@gmail.com' && user.emailVerified;
    document.getElementById('app').hidden = !ok;
    if (!ok) {
      orders = []; banned = []; list.textContent = '';
      msg.textContent = 'لازم تدخل بزر Google بحساب الأدمن. ';
      var a = el('a', 'تسجيل الدخول', 'btn');
      a.href = '/sign-in?redirect=%2Fadmin-orders.html';
      msg.appendChild(a);
      return;
    }
    msg.textContent = '';
    stop.push(db.collection('orders').orderBy('createdAt', 'desc').limit(300).onSnapshot(function (s) {
      orders = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
      draw();
    }, fail));
    stop.push(db.collection('banned').onSnapshot(function (s) {
      banned = s.docs.map(function (d) { return d.id; });
      draw();
    }, fail));
  });
})();
