/* language switch: EN <-> AR */
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.lang__btn');
  var en = document.querySelector('.copy--en');
  var ar = document.querySelector('.copy--ar');

  function setLang(lang) {
    var isAr = lang === 'ar';
    root.lang = isAr ? 'ar' : 'en';
    root.dir = isAr ? 'rtl' : 'ltr';
    en.hidden = isAr;
    ar.hidden = !isAr;
    document.body.classList.toggle('lang-ar', isAr);
    buttons.forEach(function (b) { b.classList.toggle('is-on', b.dataset.lang === lang); });
    document.querySelectorAll('[data-ar],[data-ar-html]').forEach(function (el) {
      var html = el.getAttribute('data-ar-html');
      if (html) {
        if (!el.dataset.enHtml) el.dataset.enHtml = el.innerHTML;
        el.innerHTML = isAr ? html : el.dataset.enHtml;
        return;
      }
      if (!el.dataset.en) el.dataset.en = el.textContent;
      el.textContent = isAr ? el.dataset.ar : el.dataset.en;
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  /* project filters */
  var filters = document.querySelectorAll('.filter');
  var rows = document.querySelectorAll('.proj');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      var f = btn.dataset.filter;
      rows.forEach(function (r) {
        r.classList.toggle('is-hidden', !(f === 'all' || r.dataset.cat === f));
      });
    });
  });

  /* mobile nav */
  var panel = document.getElementById('navpanel');
  var openBtn = document.querySelector('.menu-btn');
  var closeBtn = document.querySelector('.navpanel__close');
  if (panel && openBtn) {
    var setOpen = function (open) {
      panel.hidden = !open;
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    openBtn.addEventListener('click', function () { setOpen(panel.hidden); });
    closeBtn.addEventListener('click', function () { setOpen(false); });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
  }
})();
