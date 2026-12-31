// بيدمج المنتجات اللي بتضيفها من الأدمن مع المنتجات الأصلية
(function () {
  var URL = 'https://firestore.googleapis.com/v1/projects/gen-lang-client-0890631549/databases/(default)/documents/products?pageSize=300&key=AIzaSyCYRUWXwT6oDXkbIIlBPx2ZjmzZytwG7UY';
  var saved = '[]';
  try { saved = localStorage.getItem('cloudProducts') || '[]'; } catch (e) {}

  JSON.parse(saved).forEach(function (p) {
    var i = products.findIndex(function (x) { return x.id === p.id; });
    if (p.deleted) { if (i >= 0) products.splice(i, 1); }
    else if (i >= 0) products[i] = p;
    else products.push(p);
  });

  var cat = new URLSearchParams(location.search).get('cat');
  if (cat && document.querySelector('.categories-section')) {
    window.HYZEN_CAT = cat;
    for (var i = products.length - 1; i >= 0; i--) if (products[i].category !== cat) products.splice(i, 1);
  }

  fetch(URL).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
    var fresh = JSON.stringify((d.documents || []).map(function (x) { return JSON.parse(x.fields.json.stringValue); }));
    if (fresh === saved) return;
    localStorage.setItem('cloudProducts', fresh);
    location.reload();
  }).catch(function (e) { console.warn('catalog', e); });
})();
