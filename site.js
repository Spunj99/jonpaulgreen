// Jon Paul Green - menu + slideshow

(function () {
  // ----- mobile menu -----
  var body = document.body;
  var btn = document.querySelector('.menu-btn');
  var scrim = document.querySelector('.scrim');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) nav.focus();   // into the drawer without a focus box on the first link
  }
  if (btn) {
    btn.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
    scrim.addEventListener('click', function () { setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('menu-open')) { setMenu(false); btn.focus(); }
    });
    matchMedia('(min-width: 900px)').addEventListener('change', function () { setMenu(false); });
  }

  // ----- slideshow -----
  var gallery = document.querySelector('.gallery');
  if (!gallery) return;
  var slides = gallery.querySelectorAll('.slide');
  var count = gallery.querySelector('.count');
  var n = slides.length;
  var cur = 0;
  if (n < 2) return;

  // slides after the first carry data-srcset until they are about to be shown
  function load(i) {
    var img = slides[(i + n) % n];
    if (img.dataset.srcset) {
      img.srcset = img.dataset.srcset;
      img.removeAttribute('data-srcset');
    }
  }
  function show(i) {
    i = (i + n) % n;
    load(i);
    slides[cur].classList.remove('is-active');
    slides[cur].setAttribute('aria-hidden', 'true');
    slides[i].classList.add('is-active');
    slides[i].removeAttribute('aria-hidden');
    cur = i;
    count.textContent = (i + 1) + ' / ' + n;
    load(i + 1); load(i - 1);   // warm the neighbours
  }

  gallery.querySelector('.prev').addEventListener('click', function () { show(cur - 1); });
  gallery.querySelector('.next').addEventListener('click', function () { show(cur + 1); });

  document.addEventListener('keydown', function (e) {
    if (body.classList.contains('menu-open') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });

  // swipe
  var stage = gallery.querySelector('.stage');
  var x0 = null, y0 = 0;
  stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
  stage.addEventListener('pointerup', function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener('pointercancel', function () { x0 = null; });

  // fetch the next image once the page has settled
  window.addEventListener('load', function () { load(1); load(n - 1); });
})();
