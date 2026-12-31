// شاشة تحميل (Skeleton) تظهر أول دخول على الموقع
(function () {
  try {
    if (sessionStorage.getItem('hyzenLoaded')) return;
    sessionStorage.setItem('hyzenLoaded', '1');
  } catch (e) {}

  var root = document.documentElement;
  var style = document.createElement('style');
  style.textContent = [
    'html.sk body{pointer-events:none}',
    'html.sk body *,html.sk body *::before,html.sk body *::after,html.sk input::placeholder{color:transparent!important;text-shadow:none!important}',
    'html.sk body :is(h1,h2,h3,h4,p,li,label,button,input,img,.logo,.icon-btn,.search-box,.shop-search,.section-tag,.header-signin-btn){',
    'background:linear-gradient(90deg,rgba(128,128,128,.14) 25%,rgba(128,128,128,.3) 50%,rgba(128,128,128,.14) 75%)!important;',
    'background-size:200% 100%!important;border-color:transparent!important;box-shadow:none!important;border-radius:10px;',
    'animation:skMove 1.2s linear infinite!important}',
    'html.sk img{object-position:-9999px 0!important}',
    'html.sk svg,html.sk .logo *{visibility:hidden}',
    '@keyframes skMove{from{background-position:200% 0}to{background-position:-200% 0}}',
    '@media (prefers-reduced-motion:reduce){html.sk body *{animation:none!important}}'
  ].join('');
  document.head.appendChild(style);
  root.classList.add('sk');

  var start = Date.now();
  function done() { root.classList.remove('sk'); }
  window.addEventListener('load', function () {
    setTimeout(done, Math.max(0, 900 - (Date.now() - start)));
  });
  setTimeout(done, 4000); // حتى ما تعلق لو النت بطيء
})();
