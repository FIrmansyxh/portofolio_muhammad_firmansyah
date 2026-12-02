/* Home page interactivity and dynamic project card rendering */
(function () {
  const { esc, initLightbox } = window.PortfolioUI;
  const projects = window.PORTFOLIO_PROJECTS || [];

  /* 1. Render all project cards from js/projects-data.js */
  const grid = document.getElementById('projectsGrid');
  if (grid && projects.length) {
    grid.innerHTML = projects.map(p => {
      const href = `project.html?id=${encodeURIComponent(p.id)}`;
      const imgStyle = p.coverPosition ? ` style="object-position:${esc(p.coverPosition)}"` : '';
      const impactHtml = (p.cardImpact || []).map(item => `<li>${esc(item)}</li>`).join('');
      const chipsHtml = (p.chips || []).map(c => `<span class="chip">${esc(c)}</span>`).join('');
      const linksHtml = (p.links || []).map(l =>
        `<a class="proj-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
      ).join('');
      const ndaHtml = p.nda
        ? `<div class="proj-nda"><span class="nda-tag">${esc(p.nda.tag)}</span><span>${esc(p.nda.text)}</span></div>`
        : '';

      return `
        <article class="proj-card fade-up" data-cat="${esc(p.cats || '')}">
          <div class="proj-media">
            <span class="proj-num-badge">${esc(p.num)}</span>
            <img src="${esc(p.cover)}" alt="${esc(p.coverAlt || p.title)}"${imgStyle} loading="lazy" decoding="async" />
          </div>
          <div class="proj-body">
            <div class="proj-tag">${esc(p.category)}</div>
            <h3 class="proj-title"><a href="${href}">${esc(p.title)}</a></h3>
            <p class="proj-desc">${esc(p.summary || (p.overview && p.overview[0]) || '')}</p>
            <div class="proj-detail-grid">
              <div>
                <div class="proj-detail-label">Role</div>
                <div class="proj-detail-value">${esc(p.role)}</div>
              </div>
              <div>
                <div class="proj-detail-label">Timeline</div>
                <div class="proj-detail-value">${esc(p.timeline)}</div>
              </div>
            </div>
            <div class="proj-impact">
              <div class="proj-impact-label">Impact</div>
              <ul>${impactHtml}</ul>
            </div>
            <div class="proj-chips">${chipsHtml}</div>
            <div class="proj-links">
              ${linksHtml}
              <a class="proj-case-btn" href="${href}">Case Study →</a>
            </div>
            ${ndaHtml}
          </div>
        </article>
      `;
    }).join('');
  }

  /* 2. Duplicate marquee tracks seamlessly for infinite scroll */
  ['marqueeRow1', 'marqueeRow2'].forEach(id => {
    const track = document.getElementById(id);
    if (!track) return;
    track.insertAdjacentHTML('beforeend', track.innerHTML);
  });

  /* 3. Project category filters */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projCards = document.querySelectorAll('.proj-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      projCards.forEach(card => {
        const cats = (card.dataset.cat || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('visible');
      });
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
