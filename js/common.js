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
      mobileDrawer.inert = true;
    };

    mobileDrawer.inert = true;
    menuToggle.addEventListener('click', () => {
      const opening = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', opening);
      mobileDrawer.setAttribute('aria-hidden', String(!opening));
      mobileDrawer.inert = !opening;
      if (opening) mobileDrawer.querySelector('a')?.focus();
      menuToggle.setAttribute('aria-expanded', String(opening));
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) { closeDrawer(); menuToggle.focus(); }
    });
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  function initPillGlide() {
    const nav = document.querySelector('.nav-links');
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    if (!links.length) return;
    const pill = document.createElement('span');
    pill.className = 'nav-pill-glide';
    pill.setAttribute('aria-hidden', 'true');
    nav.prepend(pill);
    const move = link => {
      if (!link) return;
      const navBox = nav.getBoundingClientRect();
      const linkBox = link.getBoundingClientRect();
      pill.style.width = `${linkBox.width}px`;
      pill.style.height = `${linkBox.height}px`;
      pill.style.transform = `translate(${linkBox.left - navBox.left + nav.scrollLeft}px, ${linkBox.top - navBox.top}px)`;
      links.forEach(item => item.classList.toggle('active', item === link));
    };
    links.forEach(link => link.addEventListener('click', () => move(link)));
    const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) move(links.find(link => link.hash === `#${current.target.id}`));
    }, { rootMargin: '-22% 0px -58% 0px', threshold: [0, 0.1, 0.35, 0.65] });
    sections.forEach(section => observer.observe(section));
    window.addEventListener('resize', () => move(links.find(link => link.classList.contains('active')) || links[0]), { passive: true });
    move(links[0]);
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
    const available = () => imgs.filter(img => !img.closest('.is-hidden'));

    const render = () => {
      const img = imgs[lbIndex];
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || '';
      lbCaption.textContent = getCaption ? getCaption(img) : (img.alt || '');
      const visible = available();
      lbCount.textContent = (visible.indexOf(img) + 1) + ' / ' + visible.length;
      if (lbPrev && lbNext) { lbPrev.hidden = visible.length < 2; lbNext.hidden = visible.length < 2; }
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
      const visible = available();
      if (!visible.length) return;
      const next = (visible.indexOf(imgs[lbIndex]) + dir + visible.length) % visible.length;
      lbIndex = imgs.indexOf(visible[next]);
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
      if (e.key === 'Tab') {
        const controls = Array.from(lightbox.querySelectorAll('button:not([hidden])'));
        const first = controls[0], last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    });
  }

  // Move background accents gently without changing the layout or scroll behavior.
  function initScrollAtmosphere() {
    const field = document.querySelector('.motion-field');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!field) return;
    let scheduled = false;
    const update = () => {
      scheduled = false;
      const offset = motion.matches ? 0 : Math.sin(window.scrollY / 700) * 32;
      field.style.setProperty('--motion-offset', offset.toFixed(1) + 'px');
    };
    const onScroll = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    motion.addEventListener?.('change', update);
    update();
  }

  window.PortfolioUI = { esc, initScrollProgress, initMobileDrawer, initLightbox };

  initScrollProgress();
  initMobileDrawer();
  initPillGlide();
  initScrollAtmosphere();
})();
