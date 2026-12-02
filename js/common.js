/* Shared UI utilities for index.html and project.html */
(function () {
  const esc = s => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function initScrollProgress() {
    const progressEl = document.getElementById('scrollProgress');
    if (!progressEl) return;
    const updateProgress = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? (doc.scrollTop / total) * 100 : 0;
      progressEl.style.width = pct.toFixed(2) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  function initMobileDrawer() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (!menuToggle || !mobileDrawer) return;

    const closeDrawer = () => {
      mobileDrawer.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const opening = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', opening);
      mobileDrawer.setAttribute('aria-hidden', String(!opening));
      menuToggle.setAttribute('aria-expanded', String(opening));
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  function initLightbox(images, getCaption) {
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightboxImg');
    const lbCaption = document.getElementById('lightboxCaption');
    const lbCount = document.getElementById('lightboxCount');
    const lbClose = document.getElementById('lightboxClose');
    const lbPrev = document.getElementById('lightboxPrev');
    const lbNext = document.getElementById('lightboxNext');
    if (!lightbox || !lbImg || !lbClose) return;

    const imgs = Array.from(images || []);
    let lbIndex = 0;
    let lbLastFocus = null;

    const render = () => {
      const img = imgs[lbIndex];
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || '';
      lbCaption.textContent = getCaption ? getCaption(img) : (img.alt || '');
      lbCount.textContent = (lbIndex + 1) + ' / ' + imgs.length;
    };

    const open = index => {
      if (!imgs.length) return;
      lbIndex = (index + imgs.length) % imgs.length;
      lbLastFocus = document.activeElement;
      render();
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lb-open');
      lbClose.focus({ preventScroll: true });
    };

    const close = () => {
      if (!lightbox.classList.contains('open')) return;
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lb-open');
      if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus({ preventScroll: true });
    };

    const move = dir => {
      if (!imgs.length) return;
      lbIndex = (lbIndex + dir + imgs.length) % imgs.length;
      render();
    };

    if (imgs.length < 2 && lbPrev && lbNext) {
      lbPrev.hidden = true;
      lbNext.hidden = true;
    }

    imgs.forEach((img, i) => {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Enlarge preview: ' + (img.alt || 'image'));
      img.addEventListener('click', () => open(i));
      img.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          open(i);
        }
      });
    });

    lbClose.addEventListener('click', close);
    if (lbPrev) lbPrev.addEventListener('click', () => move(-1));
    if (lbNext) lbNext.addEventListener('click', () => move(1));
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) close();
    });

    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    });
  }

  window.PortfolioUI = { esc, initScrollProgress, initMobileDrawer, initLightbox };

  initScrollProgress();
  initMobileDrawer();
})();
