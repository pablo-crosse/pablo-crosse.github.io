/* Pablo Crosse — Portfolio : langue, menu mobile, lecteurs vidéo, CV */
(function () {
  var html = document.documentElement;

  // ----- Langue FR / EN (mémorisée, anglais par défaut hors navigateurs francophones)
  function setLang(l) {
    html.setAttribute('data-lang', l);
    html.setAttribute('lang', l);
    try { localStorage.setItem('pc-lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang-sw').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      setLang(html.getAttribute('data-lang') === 'en' ? 'fr' : 'en');
    });
  });

  // ----- Menu burger (mobile)
  var mm = document.querySelector('.mm');
  if (mm) {
    var burger = mm.querySelector('.mm-burger');
    var toggle = function (open) {
      mm.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    burger.addEventListener('click', function () { toggle(!mm.classList.contains('open')); });
    mm.querySelectorAll('.mm-links a, .mm-bar .logo').forEach(function (a) {
      a.addEventListener('click', function () { toggle(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  }

  // ----- Image d'accueil + bouton lecture : un clic lance la vidéo
  document.querySelectorAll('.pp-poster').forEach(function (p) {
    p.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = p.getAttribute('data-src');
      f.title = p.getAttribute('data-title') || '';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      p.replaceWith(f);
    });
  });

  // ----- Téléchargement du CV (garde le nom du fichier)
  document.querySelectorAll('.cv-dl[download]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!window.fetch || !window.URL) return;
      e.preventDefault();
      fetch(a.href).then(function (r) { return r.blob(); }).then(function (b) {
        var t = document.createElement('a');
        t.href = URL.createObjectURL(b);
        t.download = a.getAttribute('download');
        document.body.appendChild(t); t.click(); t.remove();
      }).catch(function () { window.open(a.href, '_blank'); });
    });
  });

  // ----- Apparition douce des éléments au défilement
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var els = document.querySelectorAll('.pj-item, .pp-video, .pp-texts > div, .pp-shots img, .pp-next, .ap-photo, .ap-text, .ap-soft, .ap-links, .ct-links a, .cv-sheet');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.92) { el.classList.add('rv'); el.style.transitionDelay = Math.min(i, 5) * 0.08 + 's'; requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('in'); }); }); }
      else { el.classList.add('rv'); io.observe(el); }
    });
  }
})();
