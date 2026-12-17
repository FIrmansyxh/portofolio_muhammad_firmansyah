/* Home page interactivity and dynamic project card rendering */
(function () {
  const { esc, initLightbox } = window.PortfolioUI;
  const projects = window.PORTFOLIO_PROJECTS || [];

  /* 1. Render all project cards from js/projects-data.js */
  const grid = document.getElementById('projectsGrid');
  if (grid && projects.length) {
    grid.innerHTML = projects.map(p => {
      const href = `projects/${encodeURIComponent(p.id)}.html`;
      const imgStyle = p.coverPosition ? ` style="object-position:${esc(p.coverPosition)}"` : '';
      const evidence = p.cardImpact?.[0] || p.summary;

      return `
        <article class="proj-card fade-up" id="project-${esc(p.id)}" data-id="${esc(p.id)}" data-cat="${esc(p.cats || '')}" data-search="${esc([p.title, p.category, p.summary, p.role, ...(p.chips || [])].join(' ').toLowerCase())}">
          <div class="proj-media">
            <span class="proj-num-badge">${esc(p.num)}</span>
            <img src="${esc(p.cardImage || p.cover)}" alt="${esc(p.cardImageAlt || p.coverAlt || p.title)}"${imgStyle} loading="lazy" decoding="async" />
          </div>
          <div class="proj-body">
            <div class="proj-tag">${esc(p.category)}</div>
            <h3 class="proj-title"><a href="${href}">${esc(p.title)}</a></h3>
            <p class="proj-role">${esc(p.role)}</p>
            <p class="proj-desc">${esc(evidence)}</p>
            <div class="proj-links">
              <a class="proj-case-btn" href="${href}">View case study →</a>
              ${(p.links || []).filter(link => /live demo|repository|repo/i.test(link.label)).map(link => `<a class="proj-link proj-card-action" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)} ↗</a>`).join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');
    grid.setAttribute('aria-busy', 'false');
    grid.querySelectorAll('.proj-media img').forEach(img => {
      const finish = () => img.parentElement.classList.add('image-ready');
      if (img.complete) finish();
      else { img.addEventListener('load', finish, { once: true }); img.addEventListener('error', finish, { once: true }); }
    });
  }

  /* 2. Duplicate marquee tracks seamlessly for infinite scroll */
  ['marqueeRow1', 'marqueeRow2'].forEach(id => {
    const track = document.getElementById(id);
    if (!track) return;
    for (const pill of Array.from(track.children)) {
      const copy = pill.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.append(copy);
    }
  });

  /* Search and category filters work together. */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projCards = document.querySelectorAll('.proj-card');
  const search = document.getElementById('projectSearch');
  const results = document.getElementById('projectResults');
  const params = new URLSearchParams(location.search);
  const initialFilter = params.get('filter');
  const initialButton = Array.from(filterBtns).find(btn => btn.dataset.filter === initialFilter);
  if (initialButton) {
    filterBtns.forEach(btn => { const active = btn === initialButton; btn.classList.toggle('active', active); btn.setAttribute('aria-pressed', String(active)); });
  }
  if (search) search.value = params.get('q') || '';
  const showMore = document.getElementById('showMoreProjects');
  let expanded = params.get('show') === 'all';
  const pageSize = 6;
  const matchesCard = (card, filter, query) =>
    (filter === 'all' || (card.dataset.cat || '').split(/\s+/).includes(filter)) && (!query || card.dataset.search.includes(query));
  const applyFilters = () => {
    const filter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    const query = (search?.value || '').trim().toLowerCase();
    const matches = Array.from(projCards).filter(card => matchesCard(card, filter, query));
    const visibleCount = expanded ? matches.length : Math.min(pageSize, matches.length);
    projCards.forEach(card => {
      const index = matches.indexOf(card);
      const show = index !== -1 && index < visibleCount;
      card.classList.toggle('is-hidden', !show);
      if (show) card.classList.add('visible');
    });
    if (results) results.textContent = matches.length ? `Showing ${visibleCount} of ${matches.length} project${matches.length === 1 ? '' : 's'}` : 'No projects found. Try another search or category.';
    if (showMore) {
      showMore.hidden = matches.length <= pageSize;
      showMore.textContent = expanded ? 'Show fewer projects ↑' : `Show all ${matches.length} projects ↓`;
      showMore.setAttribute('aria-expanded', String(expanded));
    }
  };
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    expanded = false;
    applyFilters();
  }));
  search?.addEventListener('input', () => { expanded = false; applyFilters(); });
  showMore?.addEventListener('click', () => {
    expanded = !expanded;
    applyFilters();
    if (!expanded) document.getElementById('projects')?.scrollIntoView({ block: 'start' });
  });
  // Reveal the originating card if it was beyond the initial six.
  const returnId = params.get('project');
  if (returnId) {
    const filter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    const query = (search?.value || '').trim().toLowerCase();
    const matches = Array.from(projCards).filter(card => matchesCard(card, filter, query));
    if (matches.findIndex(card => card.dataset.id === returnId) >= pageSize) expanded = true;
  }
  applyFilters();
  if (returnId) {
    const card = Array.from(projCards).find(item => item.dataset.id === returnId && !item.classList.contains('is-hidden'));
    if (card) requestAnimationFrame(() => { card.scrollIntoView({ block: 'center' }); card.querySelector('.proj-title a')?.focus({ preventScroll: true }); });
  }
  grid?.addEventListener('click', event => {
    const link = event.target.closest('a[href^="projects/"]');
    if (!link) return;
    const selected = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    const card = link.closest('.proj-card');
    const query = new URLSearchParams({ from: 'projects', filter: selected, project: card?.dataset.id || '' });
    if (search?.value.trim()) query.set('q', search.value.trim());
    if (expanded) query.set('show', 'all');
    link.href = link.href.split('?')[0] + '?' + query.toString();
  });

  /* A quick contact tap copies the detail; holding opens its email or chat app. */
  const intent = document.getElementById('contactIntent');
  const email = document.getElementById('contactEmail');
  const whatsapp = document.getElementById('contactWhatsApp');
  const feedback = document.getElementById('copyFeedback');
  const refreshContactDraft = () => {
    if (!intent) return;
    const kind = intent.value;
    const isRecruitment = kind === 'recruitment';
    const isCollaboration = kind === 'collaboration';
    const subject = isRecruitment
      ? 'Recruitment opportunity — [Position title]'
      : isCollaboration
        ? 'Project collaboration — [Project name]'
        : 'General inquiry — [Topic]';
    const message = isRecruitment
      ? 'Hi Firmansyah,\n\nMy name is [Your name] from [Company]. I’m reaching out about the [Position title] opportunity.\n\n[Add any relevant details here.]\n\nBest regards,\n[Your name]'
      : isCollaboration
        ? 'Hi Firmansyah,\n\nMy name is [Your name] from [Company]. I’d like to discuss a project collaboration for [Project name].\n\n[Add any relevant details here.]\n\nBest regards,\n[Your name]'
        : 'Hi Firmansyah,\n\nMy name is [Your name] from [Company]. I’d like to make a general inquiry about [Topic].\n\n[Add any relevant details here.]\n\nBest regards,\n[Your name]';
    if (email) email.href = `mailto:muhammadfirmansyah.works@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    if (whatsapp) whatsapp.href = `https://wa.me/6282245564306?text=${encodeURIComponent(message)}`;
  };
  intent?.addEventListener('change', refreshContactDraft);
  refreshContactDraft();
  const copyText = async (value, successMessage) => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
      else {
        const field = document.createElement('textarea');
        field.value = value;
        field.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.append(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      if (feedback) feedback.textContent = `${successMessage} ✓`;
    } catch (_) {
      if (feedback) feedback.textContent = 'Copy failed. Please copy it manually.';
    }
  };
  const holdTargets = [email, whatsapp].filter(Boolean);
  holdTargets.forEach(control => {
    let timer = 0;
    let startedAt = 0;
    let completed = false;
    let keyboardHold = false;
    let lastAnnouncedProgress = -1;
    const duration = 1000;
    const stop = () => {
      window.clearInterval(timer);
      control.classList.remove('is-holding');
      control.style.setProperty('--hold-progress', '0%');
    };
    const complete = () => {
      if (completed) return;
      completed = true;
      stop();
      if (feedback) feedback.textContent = control === email ? 'Opening your email app…' : 'Opening WhatsApp…';
      window.location.href = control.href;
    };
    const start = event => {
      if (event.type === 'keydown' && event.repeat) return;
      if (event.type === 'keydown' && ![' ', 'Enter'].includes(event.key)) return;
      if (event.type === 'keydown') { event.preventDefault(); keyboardHold = true; }
      window.clearInterval(timer);
      completed = false;
      lastAnnouncedProgress = -1;
      startedAt = performance.now();
      control.classList.add('is-holding');
      control.style.setProperty('--hold-progress', '0%');
      if (feedback) feedback.textContent = 'Keep holding… 0%';
      timer = window.setInterval(() => {
        const progress = Math.min(100, ((performance.now() - startedAt) / duration) * 100);
        control.style.setProperty('--hold-progress', `${progress}%`);
        const announced = Math.floor(progress / 10) * 10;
        if (announced > lastAnnouncedProgress && feedback) {
          lastAnnouncedProgress = announced;
          feedback.textContent = `Keep holding… ${announced}%`;
        }
        if (progress >= 100) complete();
      }, 16);
    };
    const cancel = event => {
      if (event?.type === 'keyup' && ![' ', 'Enter'].includes(event.key)) return;
      stop();
      if (event?.type === 'keyup' && keyboardHold) {
        keyboardHold = false;
        if (!completed) shortAction();
      }
    };
    const shortAction = () => copyText(
      control === email ? 'muhammadfirmansyah.works@gmail.com' : '+62 822 4556 4306',
      control === email ? 'Email address copied' : 'WhatsApp number copied'
    );
    control.addEventListener('pointerdown', start);
    control.addEventListener('pointerup', cancel);
    control.addEventListener('pointerleave', cancel);
    control.addEventListener('pointercancel', cancel);
    control.addEventListener('keydown', start);
    control.addEventListener('keyup', cancel);
    control.addEventListener('click', event => {
      event.preventDefault();
      if (keyboardHold) return;
      if (!completed) shortAction();
    });
  });

  /* 4. FAQ accordion */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* 5. Scroll reveal */
  const fadeEls = document.querySelectorAll('.fade-up');
  const revealInView = () => {
    const vh = window.innerHeight || 800;
    fadeEls.forEach(el => {
      if (el.classList.contains('visible')) return;
      if (el.getBoundingClientRect().top < vh + 40) el.classList.add('visible');
    });
  };
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.01 });
  fadeEls.forEach(el => obs.observe(el));
  window.addEventListener('scroll', revealInView, { passive: true });
  revealInView();

  /* 6. Lightbox on project screenshots */
  initLightbox(
    document.querySelectorAll('.proj-media img'),
    img => {
      const card = img.closest('.proj-card');
      const title = card && card.querySelector('.proj-title');
      return title ? title.textContent.trim() : (img.alt || '');
    }
  );
})();

