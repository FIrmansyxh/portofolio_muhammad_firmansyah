/* Dynamic Case Study page renderer for project.html?id=<slug> */
(function () {
  const { esc, initLightbox } = window.PortfolioUI;

  const ICON_MAP = {
    'Next.js': 'assets/icons/nextjs.svg',
    'TypeScript': 'assets/icons/typescript.svg',
    'React': 'assets/icons/react.svg',
    'Express': 'assets/icons/express.svg',
    'Laravel API': 'assets/icons/laravel.svg',
    'PostgreSQL': 'assets/icons/postgresql.svg',
    'SQLite': 'assets/icons/sqlite.svg',
    'Google Cloud': 'assets/icons/googlecloud.svg',
    'Ansible': 'assets/icons/ansible.svg',
    'Playwright': 'assets/icons/playwright.svg',
    'Postman': 'assets/icons/postman.svg',
    'GitHub': 'assets/icons/github.svg',
    'Vercel': 'assets/icons/vercel.svg',
    'JavaScript': 'assets/icons/javascript.svg',
    'HTML5': 'assets/icons/html5.svg',
    'CSS3': 'assets/icons/css3.svg',
    'Figma': 'assets/icons/figma.svg',
    'Canva': 'assets/icons/canva.svg',
    'ClickUp': 'assets/icons/clickup.svg',
    'Jira': 'assets/icons/jira.svg',
    'Confluence': 'assets/icons/confluence.svg',
    'Trello': 'assets/icons/trello.svg',
    'Notion': 'assets/icons/notion.svg',
    'MoEngage': 'assets/icons/moengage.png',
    'HubSpot': 'assets/icons/hubspot.svg',
    'WhatsApp API': 'assets/icons/whatsapp.svg',
    'WA Business API': 'assets/icons/whatsapp.svg',
    'Google Sheets API': 'assets/icons/googlesheets.svg',
    'Google Analytics': 'assets/icons/googleanalytics.svg'
  };

  const initials = name => {
    const words = name.trim().split(/[\s\/-]+/).filter(Boolean);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  const renderTechIcon = name => {
    const src = ICON_MAP[name];
    if (src) {
      const cls = src.endsWith('.png') ? ' class="rounded-icon"' : '';
      return `<img src="${esc(src)}" alt="${esc(name)}"${cls} />`;
    }
    return `<span class="tech-mono-badge">${esc(initials(name))}</span>`;
  };

  const renderParagraphs = list => list.map(txt => {
    const isPlaceholder = txt.trim().startsWith('[Placeholder');
    return `<p${isPlaceholder ? ' class="placeholder-note"' : ''}>${esc(txt)}</p>`;
  }).join('');

  const renderOverview = project => `
    ${renderParagraphs(project.overview || [])}
    ${(project.overviewPoints || []).length ? `
      <ul class="insight-list">
        ${project.overviewPoints.map(point => `<li>${esc(point)}</li>`).join('')}
      </ul>
    ` : ''}
  `;

  const projects = window.PORTFOLIO_PROJECTS || [];
  const params = new URLSearchParams(window.location.search);
  const reqId = params.get('id') || document.documentElement.dataset.projectId;
  const currentIndex = projects.findIndex(p => p.id === reqId);
  const project = projects[currentIndex];
  const root = document.getElementById('caseRoot');

  if (!root) return;
  if (!project) {
    root.innerHTML = '<section class="case-hero"><div class="container"><h1 class="case-title">Project not found</h1><p>That project link may be incomplete or outdated.</p><a class="back-link" href="index.html#projects">← Browse all projects</a></div></section>';
    root.setAttribute('aria-busy', 'false');
    document.title = 'Project not found | Muhammad Firmansyah';
    return;
  }

  document.title = `${project.title} | Muhammad Firmansyah`;

  const actionHtml = [
    ...(project.links || []).map(l =>
      `<a class="btn-pill ${l.primary ? 'primary' : 'outline'}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
    ),
    project.nda
      ? `<span class="nda-badge"><strong>${esc(project.nda.tag)}</strong> ${esc(project.nda.text)}</span>`
      : ''
  ].join('');

  const statsHtml = (project.keyStats || []).map(st => `
    <div class="stat-box">
      <div class="stat-val">${esc(st.value)}</div>
      <div class="stat-lbl">${esc(st.label)}</div>
    </div>
  `).join('');

  const techHtml = (project.technologies || []).map(grp => `
    <div>
      <div class="tech-group-label">${esc(grp.group)}</div>
      <div class="tech-pills">
        ${grp.items.map(item => `
          <span class="tech-pill">${renderTechIcon(item)}<span>${esc(item)}</span></span>
        `).join('')}
      </div>
    </div>
  `).join('');

  const coverPosStyle = project.coverPosition ? ` style="object-position: ${esc(project.coverPosition)}"` : '';

  const galleryHtml = (project.gallery || []).filter(item => item.image && item.image !== project.cover).map((item, idx) => `
    <figure class="gallery-card">
      <div class="gallery-media">
        ${item.image
          ? `<img src="${esc(item.image)}" alt="${esc(item.title)}" data-lb-title="${esc(item.title)}" decoding="async" />`
          : `<div class="gallery-slot-empty">
               <span class="slot-badge">Gallery Slot 0${idx + 1}</span>
               <span class="slot-hint">Ready for additional screenshots or mockups</span>
             </div>`
        }
      </div>
      <figcaption class="gallery-caption-box">
        <div class="gallery-caption-title">${esc(item.title)}</div>
        <p class="gallery-caption-desc">${esc(item.caption.replace(/^\[Gallery Slot \d+\] — /, ''))}</p>
      </figcaption>
    </figure>
  `).join('');

  const coverGalleryHtml = `
    <figure class="case-visual gallery-main-preview">
      <div class="cover-frame">
        <img src="${esc(project.cover)}" alt="${esc(project.coverAlt || project.title)}"${coverPosStyle} data-lb-title="${esc(project.title)}" decoding="async" />
        <span class="cover-zoom-hint">⤢ Click to inspect</span>
      </div>
      ${project.coverNotes ? `<figcaption class="workflow-notes"><ol>
        ${project.coverNotes.map(note => `<li>${esc(note)}</li>`).join('')}
      </ol></figcaption>` : ''}
    </figure>
  `;

  const otherProjects = [];
  for (let offset = 1; offset <= 3 && offset < projects.length; offset++) {
    otherProjects.push(projects[(currentIndex + offset) % projects.length]);
  }

  const moreHtml = otherProjects.map(op => `
    <a class="more-card" href="projects/${encodeURIComponent(op.id)}.html">
      <img class="more-thumb" src="${esc(op.cover)}" alt="${esc(op.title)}" decoding="async" />
      <div>
        <div class="more-title">${esc(op.title)}</div>
        <div class="more-role">${esc(op.role)}, ${esc(op.timeline)}</div>
      </div>
    </a>
  `).join('');

  root.innerHTML = `
    <section class="case-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html#hero">Home</a>
          <span class="sep">/</span>
          <a href="index.html#projects">Projects</a>
          <span class="sep">/</span>
          <span class="cur">${esc(project.title)}</span>
        </nav>

        <div class="case-hero-grid">
          <div class="case-hero-copy">
            <div class="case-eyebrow">${esc(project.num)}, ${esc(project.category)}</div>
            <h1 class="case-title">${esc(project.title)}</h1>
            ${project.summary ? `<p class="case-summary">${esc(project.summary)}</p>` : ''}

            <div class="case-meta-bar">
              <div class="case-meta-items">
                <div class="case-meta-item"><span class="k">Role</span><span class="v">${esc(project.role)}</span></div>
                <div class="case-meta-item"><span class="k">Timeline</span><span class="v">${esc(project.timeline)}</span></div>
              </div>
              <div class="case-actions">${actionHtml}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="detail-band alt insight-band" id="project-insights">
      <div class="container">
        <div class="insight-grid">
          <section class="insight-card insight-overview" id="overview">
            <div class="split-label">OVERVIEW</div>
            <div class="insight-content">${renderOverview(project)}</div>
          </section>
          <div class="insight-side">
            <section class="insight-card" id="challenge">
              <div class="split-label">CHALLENGE</div>
              <div class="insight-content">${renderParagraphs(project.challenge || [])}</div>
            </section>
            <section class="insight-card" id="result">
              <div class="split-label">RESULT</div>
              <div class="insight-content">${renderParagraphs(project.result || [])}</div>
            </section>
          </div>
        </div>
      </div>
    </section>

    <section class="detail-band" id="key-statistics">
      <div class="container">
        <div class="band-eyebrow">KEY STATISTICS</div>
        <div class="stats-stage">
          <div class="stats-grid">${statsHtml}</div>
        </div>
      </div>
    </section>

    <section class="detail-band alt" id="technologies">
      <div class="container">
        <div class="split-row">
          <div class="split-label">TECHNOLOGIES</div>
          <div class="tech-groups">${techHtml}</div>
        </div>
      </div>
    </section>

    <section class="detail-band" id="gallery">
      <div class="container">
        <div class="band-eyebrow">GALLERY</div>
        ${coverGalleryHtml}
        ${galleryHtml ? `<div class="gallery-grid">${galleryHtml}</div>` : ''}
      </div>
    </section>
    <section class="detail-band alt" id="more-projects">
      <div class="container">
        <div class="band-eyebrow">MORE PROJECTS</div>
        <div class="more-grid">${moreHtml}</div>
        <a href="index.html#projects" class="back-link">← Back to all projects</a>
      </div>
    </section>
  `;

  root.setAttribute('aria-busy', 'false');
  if (params.get('from') === 'projects') {
    const filter = params.get('filter');
    const backParams = new URLSearchParams();
    if (['all', 'ai', 'erp', 'growth'].includes(filter)) backParams.set('filter', filter);
    if (params.get('project')) backParams.set('project', params.get('project'));
    if (params.get('q')) backParams.set('q', params.get('q'));
    if (params.get('show') === 'all') backParams.set('show', 'all');
    const backUrl = 'index.html?' + backParams.toString() + '#projects';
    root.querySelectorAll('a[href="index.html#projects"]').forEach(link => { link.href = backUrl; });
  }

  initLightbox(
    document.querySelectorAll('[data-lb-title]'),
    img => img.dataset.lbTitle || img.alt || ''
  );
})();
