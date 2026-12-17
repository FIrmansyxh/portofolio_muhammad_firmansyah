/* Single source of truth for all 14 portfolio projects.
 * Powers both the project cards on index.html and the Case Study view on project.html.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'ielts-learning-platform',
    num: '01',
    cats: 'ai erp',
    category: 'Self-Initiated, End-to-End Build',
    status: 'Personal Project',
    title: 'IELTS Learning Platform',
    role: 'System Analyst & Prompter',
    timeline: '2026, Personal Project',
    cardImage: 'assets/projects/ielts-writing-eval.webp',
    cardImageAlt: 'IELTS writing evaluation with rubric feedback',
    cover: 'assets/projects/ielts-platform.webp',
    coverPosition: 'left top',
    coverAlt: 'IELTS Learning Platform',
    summary: 'Self-initiated end-to-end build to sharpen AI-assisted, spec-driven product delivery. A Bahasa Indonesia learning platform from A1 to C1 with a 4-tier curriculum, gated progression, Skip Test, 7 question types, and local AI Writing grading.',
    cardImpact: [
      'Wrote 25 specifications for a four-tier learning platform with local AI writing assessment.',
      'Runs locally at zero operating cost'
    ],
    chips: ['Next.js', 'TypeScript', 'SQLite', 'Spec-Driven', 'AI Agents', 'Playwright'],
    links: [
      { label: 'Repository', url: 'https://github.com/FIrmansyxh/IELTS-Learning-Platform', primary: true },
      { label: 'Spec documents', url: 'https://github.com/FIrmansyxh/IELTS-Learning-Platform/tree/main/specifications', primary: false }
    ],
    nda: null,
    overview: [
      'A self-initiated English-learning platform for Indonesian learners preparing for IELTS. I led the product analysis and AI-assisted build from a written specification, shaping a guided path from CEFR A1 foundations through C1-level practice. The experience combines structured lessons, interactive exercises, progress gates, and local writing feedback in one free, locally run product.'
    ],
    overviewPoints: [
      'Four progressive learning tiers map the curriculum from CEFR A1 to C1, with gated advancement tied to learner progress.',
      'A Skip Test placement flow lets returning learners start at a more suitable level instead of repeating earlier material.',
      'Seven practice formats cover multiple choice, fill-in-the-blank, True/False/Not Given, matching, sentence ordering, writing, and speaking.',
      'Local AI writing evaluation estimates an IELTS band and explains rubric feedback without relying on a paid external API.',
      'A progress dashboard and mastery checkpoints help learners track their path through lessons and assessment stages.'
    ],
    challenge: [
      'Maintaining strict alignment between product requirements and AI-generated code across a multi-tier A1–C1 curriculum, deterministic gated progression rules, 7 distinct exercise formats, and local AI Writing evaluation without relying on paid external APIs.'
    ],
    result: [
      'Shipped a fully local platform running at zero operating cost, backed by 25 written product and technical specifications on GitHub, Playwright end-to-end test coverage, and IELTS band estimation across the 4-tier curriculum.'
    ],
    keyStats: [
      { value: '4 Tiers', label: 'A1 to C1 curriculum & gated progression' },
      { value: '25 Specs', label: 'Written product & technical specifications' },
      { value: '7 Types', label: 'Interactive exercise & assessment formats' },
      { value: '100% Local', label: 'Zero-cost AI writing grading runtime' }
    ],
    technologies: [
      { group: 'FRONTEND', items: ['Next.js', 'TypeScript'] },
      { group: 'DATA & STORAGE', items: ['SQLite'] },
      { group: 'AI & WORKFLOW', items: ['Spec-Driven', 'AI Agents'] },
      { group: 'QUALITY', items: ['Playwright'] }
    ],
    gallery: [
      { title: 'Main Learning Dashboard', caption: 'Main platform dashboard displaying 4-tier curriculum progress and IELTS band estimate.', image: 'assets/projects/ielts-platform.webp' },
      { title: 'Curriculum & Gated Progression', caption: 'Tier 1–4 structured learning map (CEFR A1–C1) with mastery crowns and Boss Stage gates.', image: 'assets/projects/ielts-curriculum-map.webp' },
      { title: 'Interactive Question Types', caption: 'Cross-skill mixed practice builder supporting multiple choice, fill-in-the-blank, TFNG, matching, sentence ordering, Writing, and Speaking tasks.', image: 'assets/projects/ielts-question-types.webp' },
      { title: 'Local AI Writing Evaluation', caption: 'Automated local LLM Writing evaluation showing estimated overall band score, Indonesian rubric explanation, and per-criterion breakdown.', image: 'assets/projects/ielts-writing-eval.webp' }
    ]
  },
  {
    id: 'erp-sekar-anom',
    num: '02',
    cats: 'erp',
    category: 'ERP, Freelance',
    status: 'Freelance, Production',
    title: 'Warehouse ERP for Sekar Anom Group',
    role: 'System Analyst, Prompter & Project Manager',
    timeline: '2026, Freelance',
    cover: 'assets/projects/erp-weighing.webp',
    coverPosition: 'left top',
    coverNotes: [
      'At the scale, match the bale to its coupon and verify the net weight after tare.',
      'At the cashier, look up the purchase coupon to check payment status and total net tonnage.'
    ],
    coverAlt: 'Bale lookup and gross and net weights in the warehouse weighing module',
    summary: 'Warehouse staff needed to keep recording tobacco deliveries when the connection dropped. As system analyst and project manager, I worked with one full-stack developer to deliver an offline-capable ERP across 10+ modules and six access roles.',
    cardImpact: [
      'Delivered 10+ warehouse modules with offline sync and six access roles.',
      '6 user roles with role-based access and offline-capable sync'
    ],
    chips: ['React', 'TypeScript', 'Laravel API', 'PostgreSQL', 'RBAC', 'Offline-first'],
    links: [
      { label: 'Live demo', url: 'https://trial-custom-erp.vercel.app/', primary: true }
    ],
    nda: { tag: 'Private', text: 'Client project. Source code and assets are protected, demo only.' },
    overview: [
      'At intake, staff find a bale by barcode or purchase coupon, record its weight and check the tare deduction. The cashier then uses the purchase coupon to track payment. The same system covers stock, sample shipments and regular deliveries.'
    ],
    overviewPoints: [
      'Intake and weighing: find a bale by barcode or purchase coupon, record gross weight, and calculate net weight after tare.',
      'Cashier workflow: use the purchase coupon to review payment status and total net tonnage.',
      'Operational scope: tobacco sorting, stock management, weighing, cashiering, and sample and regular shipment flows.',
      'Built with one full-stack developer for warehouse staff, with 10+ modules, six access roles, and offline-capable synchronization.',
      'The delivered system includes analytics dashboards and Excel exports.'
    ],
    challenge: [
      'Translating complex real-world warehouse workflows across tobacco sorting, weighing, cashiering, and dual shipment flows (sample & regular) into 10+ structured modules with 6 RBAC user roles and offline-capable synchronization resilient to field connectivity conditions.'
    ],
    result: [
      'Delivered an integrated end-to-end ERP system covering sorting to delivery across 10+ modules, 6 role-based access levels, offline-first synchronization, automated analytics dashboards, and Excel exports, complete with a live public sample demo.'
    ],
    keyStats: [
      { value: '10+ Modules', label: 'End-to-end sorting to delivery flow' },
      { value: '6 Roles', label: 'Role-based access control (RBAC)' },
      { value: 'Offline-first', label: 'Resilient warehouse sync capability' },
      { value: 'Excel Export', label: 'Automated analytics & financial reports' }
    ],
    technologies: [
      { group: 'FRONTEND', items: ['React', 'TypeScript'] },
      { group: 'BACKEND & DATA', items: ['Laravel API', 'PostgreSQL'] },
      { group: 'ARCHITECTURE', items: ['RBAC', 'Offline-first'] }
    ],
    gallery: [
      { title: 'Warehouse ERP Overview', caption: 'Main operational console for monitoring warehouse modules, stock, and delivery workflows.', image: 'assets/projects/erp-sekar-maju.webp' },
      { title: 'Farmer Registration & Weighing', caption: 'Weighing module featuring bale/coupon lookup, automatic tare calculation, and per-farmer weighing history.', image: 'assets/projects/erp-weighing.webp' },
      { title: 'Cashier & Shipment Tracking', caption: 'Cashier module for coupon purchase summaries, paid/unpaid status tracking, and total net tonnage.', image: 'assets/projects/erp-cashier.webp' },
      { title: 'Analytics & Excel Reports', caption: 'Real-time Analytics Dashboard displaying capital purchases, sales, stock valuation, net profit margin, monthly purchase trends, and Excel export.', image: 'assets/projects/erp-analytics.webp' }
    ]
  },
  {
    id: 'ai-learning-tracker',
    num: '03',
    cats: 'ai erp',
    category: 'AI Adoption, Vascomm',
    status: 'Internal Product',
    title: 'AI Learning Tracker',
    role: 'Product Manager',
    timeline: '2026, Vascomm',
    cover: 'assets/projects/ai-learning-tracker.webp',
    coverPosition: 'left top',
    coverAlt: 'AI Learning Tracker dashboard',
    summary: 'Internal platform to track how Vascomm employees learn and apply AI, from self-study to company-run trainings. Employees log learnings and time saved while admins inspect adoption trends, division compliance, and a shared AI knowledge base.',
    cardImpact: [
      'Makes AI adoption measurable: time saved, tools used, implementation rate',
      '3 access levels: Employee, Admin, Super Admin'
    ],
    chips: ['React', 'TypeScript', 'Express', 'Recharts', 'Google Sheets API'],
    links: [
      { label: 'Live demo', url: 'https://demo-ai-learning-tracker.vercel.app/', primary: true }
    ],
    nda: { tag: 'Private', text: 'Demo runs on sample data. Source code stays closed.' },
    overview: [
      'Internal AI adoption and literacy tracking platform at PT Vascomm Solusi Teknologi, supporting the company-wide AI literacy training program. Employees log self-study and company-run trainings along with time saved, while admins monitor division adoption trends, reporting compliance, and a shared AI knowledge base (go-live planned for December 2026).'
    ],
    overviewPoints: [
      'Employees log self-study and company-run AI training, including reported time saved.',
      'Admin views track adoption trends and reporting compliance by division.',
      'A shared internal AI knowledge base brings prompts and learning material into the same product.',
      'The project lists three access levels: Employee, Admin, and Super Admin.',
      'December 2026 is the planned internal go-live date recorded for this project.'
    ],
    challenge: [
      'Turning company-wide AI training into measurable division-level adoption—tracking tools used, implementation rates, and actual time saved—while keeping employee reporting frictionless through Google Sheets API integration and 3 access tiers (Employee, Admin, Super Admin).'
    ],
    result: [
      'Built a working platform with Recharts adoption analytics, division compliance visibility, time-saved metrics, and a shared AI knowledge base ahead of the planned December 2026 internal rollout.'
    ],
    keyStats: [
      { value: '3 Access Levels', label: 'Employee, Admin & Super Admin' },
      { value: 'Time Saved', label: 'Measurable productivity impact per division' },
      { value: 'AI Knowledge Base', label: 'Shared internal prompts & guides' },
      { value: 'Dec 2026', label: 'Planned internal go-live target' }
    ],
    technologies: [
      { group: 'FRONTEND', items: ['React', 'TypeScript', 'Recharts'] },
      { group: 'BACKEND & INTEGRATION', items: ['Express', 'Google Sheets API'] }
    ],
    gallery: [
      { title: 'Adoption Analytics Dashboard', caption: 'Visualization of AI adoption trends, hours saved, and reporting compliance per division.', image: 'assets/projects/ai-learning-tracker.webp' },
      { title: 'AI Articles & Guides', caption: 'Knowledge-base page with article search, category filtering, and written AI guides for employees.', image: 'assets/projects/ai-learning-knowledge-base.png' },
      { title: 'AI Learning Reports', caption: 'Admin report list with employee learning activity, AI tools, implementation status, and reported time saved.', image: 'assets/projects/ai-learning-reports.png' },
      { title: 'Employee Management', caption: 'Admin view for employee accounts, divisions, roles, account status, and password-reset requests.', image: 'assets/projects/ai-learning-employees.png' },
      { title: 'Submit a Learning Report', caption: 'Employee form for recording an AI learning activity, tool, application status, and estimated time saved.', image: 'assets/projects/ai-learning-report-form.png' },
      { title: 'Portal Login', caption: 'Sign-in and account-registration screen for the employee and administrator portal.', image: 'assets/projects/ai-learning-login.png' }
    ]
  },
  {
    "id": "ai-personalized-learning",
    "num": "04",
    "cats": "ai",
    "category": "AI Platform, Vascomm",
    "status": "Internal IP · Vascomm",
    "title": "AI-Powered Personalized Learning Platform",
    "role": "Product Manager",
    "timeline": "2025, Vascomm",
    "cover": "assets/projects/confidential.webp",
    "coverAlt": "Confidential product preview",
    "summary": "Designed and developed an AI-based learning platform (STB) with adaptive learning paths based on students' interests, talents, and learning styles, integrated with PKN values, education & healthcare career paths, and a \"Generative AI for Educators\" training program.",
    "cardImpact": [
      "AI accuracy ≥75%, 20+ PKN modules & 4 user roles",
      "20 institutions target & 85% AI training satisfaction"
    ],
    "chips": [
      "PRD",
      "AI/ML",
      "Figma",
      "User Research",
      "Gamification",
      "Notion"
    ],
    "links": [],
    "nda": {
      "tag": "Private",
      "text": "Vascomm internal product; product interface and repository are confidential."
    },
    "overview": [
      "AI-based SaaS Learning Platform (STB) at PT Vascomm Solusi Teknologi delivering adaptive learning paths tailored to students' interests, talents, and learning styles, while integrating PKN values and career paths in education and healthcare.",
      "Complemented by a \"Generative AI for Educators\" training curriculum (covering Module 1: Dasar-dasar AI dan Generative AI and practical classroom AI tools) and designed across four core user roles — Admin, School, Teacher, and Student — grounded in UX research with 100+ educators and students."
    ],
    "challenge": [
      "Conventional learning remains impersonal, making it difficult for students to find suited materials, for teachers to analyze progress, and for curricula to connect study with real career paths in education and healthcare.",
      "Translated 100+ user interviews into user stories, user flows, wireframes, and a Notion PRD with Q1 2025 OKRs—while benchmarking against Ruangguru, Zenius, Duolingo, and Khan Academy and mitigating risks around data privacy (end-to-end encryption), initial AI accuracy, free school pilots, and teacher AI literacy."
    ],
    "result": [
      "Shipped the end-to-end PRD, competitor feature matrix, risk & mitigation plan, adaptive learning prototypes across 4 roles, and educator AI training curriculum—achieving 100% core functionality readiness through UAT prior to go-to-market.",
      "Built to achieve ≥75% AI recommendation accuracy, adoption across 20 educational institutions, 85% educator AI training satisfaction, and integration of 20+ PKN modules."
    ],
    "keyStats": [
      {
        "value": "≥ 75% Target",
        "label": "AI recommendation accuracy"
      },
      {
        "value": "20 Institutions",
        "label": "Targeted institutional adoption"
      },
      {
        "value": "85% Target",
        "label": "Educator AI training satisfaction"
      },
      {
        "value": "20+ Modules",
        "label": "Integrated PKN & career-path modules"
      }
    ],
    "technologies": [
      {
        "group": "PRODUCT & RESEARCH",
        "items": [
          "PRD",
          "User Research",
          "Figma",
          "Notion",
          "ClickUp"
        ]
      },
      {
        "group": "AI & EXPERIENCE",
        "items": [
          "AI/ML",
          "Gamification"
        ]
      }
    ],
    "gallery": [
      {
        "title": "Confidential Product Preview",
        "caption": "Vascomm internal product. Interface details are withheld from this portfolio.",
        "image": "assets/projects/confidential.webp"
      }
    ],
    "overviewPoints": [
      "Adaptive learning paths were designed around students’ interests, talents, and learning styles, with PKN content and education and healthcare career paths.",
      "The product scope defines four roles: Admin, School, Teacher, and Student; discovery included research with 100+ educators and students.",
      "The companion “Generative AI for Educators” curriculum includes AI and Generative AI fundamentals and practical classroom AI tools.",
      "The recorded delivery includes a PRD, competitor feature matrix, risk plan, and prototypes across four roles; UAT reached 100% core functionality readiness before go-to-market.",
      "Targets are labeled as targets: at least 75% recommendation accuracy, adoption across 20 institutions, and 85% educator training satisfaction; the curriculum includes 20+ PKN modules."
    ]
  },
  {
    id: 'ai-chatbot-rag',
    num: '05',
    cats: 'ai',
    category: 'AI Product, Vascomm',
    status: 'B2B SaaS, Sitamoto.ai',
    title: 'AI Chatbot RAG',
    role: 'Product Manager',
    timeline: '2025, Vascomm',
    cover: 'assets/projects/confidential.webp',
    coverAlt: 'Confidential product preview',
    summary: 'RAG-based chatbot that answers based on company knowledge base — active 24/7. Supports multi-channel (WhatsApp, website, CRM), custom personas per department, and automatic escalation to human agents.',
    cardImpact: [
      'Analytics dashboard for response performance',
      'UU PDP (data privacy law) compliant'
    ],
    chips: ['Chatbot', 'RAG', 'WhatsApp API', 'B2B SaaS'],
    links: [],
    nda: { tag: 'Private', text: 'Client deployment — code owned by Vascomm.' },
    overview: [
      'B2B SaaS RAG-based AI Knowledge Agent (Sitamoto.ai) answering 24/7 from company knowledge bases across WhatsApp, website, and CRM channels, complete with custom department personas and automatic escalation to human agents.'
    ],
    overviewPoints: [
      'Uses retrieval-augmented generation (RAG) to answer from a company knowledge base.',
      'The listed channels are WhatsApp, a website widget, and CRM.',
      'Department-specific personas tailor agent configuration to different business teams.',
      'Conversations can be escalated to human agents; response performance analytics are also included.',
      'The project description records UU PDP compliance as a product requirement.'
    ],
    challenge: [
      'Translating multi-department business requirements into clear PRDs and PoC evaluations while supporting distinct personas per division, smooth human-agent escalation, and strict compliance with Indonesia\'s personal data privacy law (UU PDP).'
    ],
    result: [
      'Shipped as one of 3 core AI products achieving 100% core functionality readiness through UAT, delivering 24/7 multi-channel support, response performance analytics, and UU PDP compliance.'
    ],
    keyStats: [
      { value: '24 / 7', label: 'Automated multi-channel support' },
      { value: '3+ Channels', label: 'WhatsApp, Web Widget & CRM' },
      { value: 'UU PDP', label: 'Data privacy compliant architecture' },
      { value: 'Auto Escalate', label: 'Seamless handoff to human agents' }
    ],
    technologies: [
      { group: 'AI & ARCHITECTURE', items: ['RAG', 'Chatbot'] },
      { group: 'INTEGRATION & MODEL', items: ['WhatsApp API', 'B2B SaaS'] }
    ],
    gallery: [
      { title: 'Confidential Product Preview', caption: 'Company-owned Vascomm / Sitamoto product. Interface details are withheld from this portfolio.', image: 'assets/projects/confidential.webp' },
      { title: 'Multi-Channel Conversation', caption: '[Gallery Slot 02] — Upload a screenshot of WhatsApp/web conversations & human-agent escalation if desired.', image: null },
      { title: 'Department Persona Settings', caption: '[Gallery Slot 03] — Upload a screenshot of custom persona configuration per department if desired.', image: null },
      { title: 'Response Analytics Dashboard', caption: '[Gallery Slot 04] — Upload a screenshot of chatbot response performance analytics if desired.', image: null }
    ]
  },
  {
    id: 'ai-screening-cv',
    num: '06',
    cats: 'ai',
    category: 'HR Tech, Vascomm',
    status: 'Confidential HR Build',
    title: 'AI Screening CV',
    role: 'Product Manager',
    timeline: '2025, Vascomm',
    cover: 'assets/projects/confidential.webp',
    coverAlt: 'AI Screening CV',
    summary: 'Automated CV screening & ranking system based on configurable job criteria. Processes up to 500 CVs in under 5 minutes with scoring breakdown, red flag alerts, and shortlist export.',
    cardImpact: [
      '500 CVs processed in under 5 minutes',
      '~80% reduction in HR screening time'
    ],
    chips: ['HR Tech', 'AI Scoring', 'ATS Integration', 'Product Design'],
    links: [],
    nda: { tag: 'Private', text: 'Confidential HR build — can demo live on a call.' },
    overview: [
      'Automated HR Tech CV screening and ranking system built at PT Vascomm Solusi Teknologi to evaluate applicants against configurable job criteria, generating scoring breakdowns, red flag alerts, and shortlist exports.'
    ],
    overviewPoints: [
      'HR teams configure job criteria used to screen and rank applicant CVs.',
      'The output includes a scoring breakdown and red-flag alerts to support review.',
      'Ranked candidates can be exported as a shortlist, with ATS workflow compatibility listed in the project scope.',
      'Recorded performance: up to 500 CVs processed in under five minutes and approximately 80% less screening time.',
      'The project is marked confidential; the portfolio notes that a live demonstration is available on request.'
    ],
    challenge: [
      'Handling inconsistent CV layouts at high volume while giving HR teams transparent scoring rationales, configurable weighting, and reliable red flag detection compatible with ATS workflows.'
    ],
    result: [
      'Processes up to 500 CVs in under 5 minutes and reduces manual HR screening time by ~80% with structured scoring breakdowns and instant shortlist export.'
    ],
    keyStats: [
      { value: '500 CVs', label: 'Processed in under 5 minutes' },
      { value: '~80% Faster', label: 'Reduction in HR screening time' },
      { value: 'Red Flags', label: 'Automated risk & gap alerts' },
      { value: 'Shortlist', label: 'Configurable criteria & export' }
    ],
    technologies: [
      { group: 'AI & PRODUCT', items: ['HR Tech', 'AI Scoring'] },
      { group: 'INTEGRATION & UX', items: ['ATS Integration', 'Product Design'] }
    ],
    gallery: [
      { title: 'Confidential Product Preview', caption: 'Protected preview — full workflow demo available live on a call.', image: 'assets/projects/confidential.webp' },
      { title: 'Job Criteria Weighting', caption: '[Gallery Slot 02] — Upload an anonymized mockup/screenshot of job criteria weighting if available.', image: null },
      { title: 'Candidate Scoring Breakdown', caption: '[Gallery Slot 03] — Upload an anonymized mockup/screenshot of scoring breakdowns & red flag alerts if available.', image: null },
      { title: 'Shortlist Export Flow', caption: '[Gallery Slot 04] — Upload an anonymized mockup/screenshot of candidate ranking & shortlist export if available.', image: null }
    ]
  },
  {
    id: 'ai-enrichment',
    num: '07',
    cats: 'ai growth',
    category: 'Sales Tech, Vascomm',
    status: 'Internal Automation',
    title: 'AI Enrichment',
    role: 'Product Manager',
    timeline: '2025, Vascomm',
    cover: 'assets/projects/confidential.webp',
    coverAlt: 'Confidential product preview',
    summary: 'AI module that auto-generates personalized first-touch emails/messages for each new lead based on name, company, industry, and role. Integrates with HubSpot, Gmail, WhatsApp Business API, and Google Sheets.',
    cardImpact: [
      '2–3x increase in email open rate',
      'Multi-CRM integration (HubSpot, Sheets, WA)'
    ],
    chips: ['CRM', 'Lead Gen', 'HubSpot', 'WA Business API'],
    links: [],
    nda: { tag: 'Private', text: 'Vascomm internal, no public code.' },
    overview: [
      'Sales Tech AI module at PT Vascomm Solusi Teknologi that auto-generates personalized first-touch emails and messages for each incoming lead using name, company, industry, and role, integrated with HubSpot, Gmail, WhatsApp Business API, and Google Sheets.'
    ],
    overviewPoints: [
      'Generates a personalized first-touch email or message using lead name, company, industry, and role.',
      'The recorded integrations are HubSpot, Gmail, WhatsApp Business API, and Google Sheets.',
      'The project outcome lists a 2–3× increase in email open rate as its reported result.',
      'This is an internal Vascomm product; its source code is not public.'
    ],
    challenge: [
      'Scaling personalized first-touch outreach across multiple sales channels without sounding generic, while aligning PoC validation, UAT readiness, and cross-platform CRM data synchronization.'
    ],
    result: [
      'Delivered a 2–3x increase in email open rate, passed UAT at 100% core functionality readiness alongside concurrent AI products, and integrated cleanly across HubSpot, Gmail, Google Sheets, and WhatsApp Business API.'
    ],
    keyStats: [
      { value: '2–3x', label: 'Increase in email open rate' },
      { value: '4 Integrations', label: 'HubSpot, Gmail, Sheets & WA' },
      { value: 'Auto Draft', label: 'Personalized first-touch outreach' },
      { value: '100% Synced', label: 'CRM & lead pipeline enrichment' }
    ],
    technologies: [
      { group: 'CRM & CHANNELS', items: ['HubSpot', 'WA Business API'] },
      { group: 'PRODUCT DOMAIN', items: ['CRM', 'Lead Gen'] }
    ],
    gallery: [
      { title: 'Confidential Product Preview', caption: 'Company-owned Vascomm product. Interface details are withheld from this portfolio.', image: 'assets/projects/confidential.webp' },
      { title: 'Lead Context Mapping', caption: '[Gallery Slot 02] — Upload a screenshot of prospect profile enrichment if desired.', image: null },
      { title: 'HubSpot & Sheets Sync', caption: '[Gallery Slot 03] — Upload a screenshot of CRM and Google Sheets sync flow if desired.', image: null },
      { title: 'Outreach Performance', caption: '[Gallery Slot 04] — Upload a screenshot of open rate and response metrics if desired.', image: null }
    ]
  },
  {
    id: 'eduwork-bootcamp-v2',
    num: '08',
    cats: 'erp growth',
    category: 'Landing Page, Eduwork',
    status: 'Shipped, 4-Week Sprint',
    title: 'Bootcamp V2 Landing Page',
    role: 'Project Manager',
    timeline: '2024, Eduwork',
    cover: 'assets/projects/landing-page-v2.webp',
    coverAlt: 'Bootcamp V2 Landing Page',
    summary: 'Coordinated end-to-end development of Eduwork\'s Bootcamp V2 Landing Page — covering class preview, tiered pricing, 12–24 sessions, 600+ alumni, 500+ hiring partners, 4-stage bootcamp flow, FAQ, and registration.',
    cardImpact: [
      '100% on-time delivery rate within 4 weeks',
      '+20% team delivery efficiency across 4 divisions'
    ],
    chips: ['Agile', 'UX Research', 'Figma', 'Conversion'],
    links: [],
    nda: { tag: 'Private', text: 'Eduwork internal repo, screens on request.' },
    overview: [
      'End-to-end delivery of Eduwork.id\'s Bootcamp V2 Landing Page to address low participation and fragmented program information. Presents a complete overview including live class previews, tiered pricing (Private Mentoring 8–12 JT, Bootcamp 200–500rb, Free Webinar), 12–24 sessions, 20–50 students per cohort, 600+ alumni, and 500+ hiring partners (Tokopedia, Bizzy, Akulaku, Alodokter, Gojek).',
      'Structured around a clear 4-stage learning journey (Week 1–5 live class, Week 6 portfolio building, Magang/Contributor, and job-ready Add-on), paired with an interactive FAQ and registration flow.'
    ],
    overviewPoints: [
      'Combines live-class previews, program information, pricing, FAQs, and registration in one landing page.',
      'Listed offers: Private Mentoring at Rp 8–12 million, Bootcamp at Rp 200,000–500,000, and a free webinar.',
      'The four-stage journey covers live classes in weeks 1–5, portfolio building in week 6, internship/contributor experience, and a job-ready add-on.',
      'Published program figures include 12–24 sessions, 20–50 students per cohort, 600+ alumni, and 500+ hiring partners.',
      'Listed partner examples are Tokopedia, Bizzy, Akulaku, Alodokter, and Gojek.'
    ],
    challenge: [
      'Eduwork previously struggled to communicate bootcamp value clearly, leading to lower participation and inconsistent user experiences. Needed to coordinate 4 cross-functional divisions (Web Dev, UI/UX, QA, and Design) under a tight 4-week remote sprint through research on design, copy, and features.'
    ],
    result: [
      'Completed 100% on-time delivery within 4 weeks with 100% alignment to quality requirements across all 4 divisions and a 20% gain in team delivery efficiency—measured against participation, user satisfaction, conversion, retention, and alumni growth.'
    ],
    keyStats: [
      { value: '100%', label: 'On-time delivery rate' },
      { value: '+20%', label: 'Team delivery efficiency gain' },
      { value: '4 Weeks', label: 'End-to-end sprint timeframe' },
      { value: '4 Divisions', label: 'Web Dev, UI/UX, QA & Design' }
    ],
    technologies: [
      { group: 'METHODOLOGY', items: ['Agile', 'Conversion'] },
      { group: 'RESEARCH & DESIGN', items: ['UX Research', 'Figma'] }
    ],
    gallery: [
      { title: 'Bootcamp V2 Landing Page', caption: 'Full landing page showcase: hero preview, 500+ business partners, tiered pricing (8–12 JT / 200–500rb / Free), 4-stage bootcamp flow, and FAQ.', image: 'assets/projects/landing-page-v2.webp' },
      { title: 'Pricing & Offer Tiers', caption: '[Gallery Slot 02] — Tiered comparison block for Private Mentoring (8–12 JT), Bootcamp (200–500rb), and Free Webinar.', image: null },
      { title: '4-Stage Bootcamp Flow', caption: '[Gallery Slot 03] — Step-by-step learner journey from Week 1–5 live sessions and Week 6 portfolio to Magang and Add-on.', image: null },
      { title: 'FAQ & Registration Flow', caption: '[Gallery Slot 04] — Participant FAQ and step-by-step registration flow.', image: null }
    ]
  },
  {
    id: 'eduwork-header-menu',
    num: '09',
    cats: 'growth',
    category: 'Product Design, Eduwork',
    status: 'UX & IA Redesign',
    title: 'Eduwork Header Menu Improvement',
    role: 'Product Manager',
    timeline: '2024, Eduwork',
    cover: 'assets/projects/header.webp',
    coverAlt: 'Eduwork Header Menu Improvement',
    summary: 'Redesigned the Eduwork website header menu, adding three structured pillars: Learning (Bootcamp, Private Class, 1on1, Video Course), Community, and Opportunities — backed by Whimsical sitemaps and Figma explorations.',
    cardImpact: [
      'Unified navigation across 3 core pillars',
      'Clearer discovery for learning, community & jobs'
    ],
    chips: ['UX Design', 'Figma', 'IA', 'ClickUp'],
    links: [],
    nda: { tag: 'Private', text: 'Internal repo; Figma file on request.' },
    overview: [
      'Website header navigation and information architecture redesign at PT Eduwork.id, organizing entry points into three structured pillars: Learning (Exclusive Member, Private Class, Webinar, Bootcamp, 1on1 Consultation, Video Course + mentor selection), Community (Feed, Event Calendar, Coeduspace, Mentor List, Contributor List, Hiring Partner List), and Opportunities.'
    ],
    overviewPoints: [
      'Reorganized the header into three top-level areas: Learning, Community, and Opportunities.',
      'Learning groups Exclusive Member, Private Class, Webinar, Bootcamp, 1-on-1 Consultation, and Video Course with mentor selection.',
      'Community groups Feed, Event Calendar, Coeduspace, Mentor List, Contributor List, and Hiring Partner List.',
      'Project materials include Whimsical sitemap work, Figma menu explorations, and ClickUp task tracking.'
    ],
    challenge: [
      'The previous Eduwork header was difficult to navigate, hindered community engagement, and left career and internship opportunities unstructured—requiring copy, design, and IA research mapped through Whimsical mind maps, Figma hero/dropdown variants, and ClickUp sprint tracking.'
    ],
    result: [
      'Delivered an intuitive mega-menu navigation structure tracked end-to-end in ClickUp and Figma, streamlining access to key learning areas, community spaces, and career/internship opportunities.'
    ],
    keyStats: [
      { value: '3 Pillars', label: 'Learning, Community & Opportunities' },
      { value: '6 Programs', label: 'Structured inside Learning mega-menu' },
      { value: 'Whimsical + Figma', label: 'Sitemap IA & interactive UI specs' },
      { value: 'ClickUp', label: 'Cross-team task & dev handoff' }
    ],
    technologies: [
      { group: 'DESIGN & IA', items: ['UX Design', 'IA', 'Whimsical', 'Figma'] },
      { group: 'PROJECT MGMT', items: ['ClickUp'] }
    ],
    gallery: [
      { title: 'Sitemap, Explorations & Live Mega-Menu', caption: 'Whimsical community sitemap, Figma layout variants across Community/Learning/Opportunity, ClickUp task tracking, and final mega-menu UI.', image: 'assets/projects/header.webp' },
      { title: 'Whimsical IA Mind Map', caption: '[Gallery Slot 02] — Full Whimsical sitemap connecting Community Feed, Event Calendar, Coeduspace, Mentor List, and Hiring Partners.', image: null },
      { title: 'Hero & Menu Explorations', caption: '[Gallery Slot 03] — Figma exploration matrix across Community, Learning, and Opportunity entry points.', image: null },
      { title: 'ClickUp Handoff & Specs', caption: '[Gallery Slot 04] — ClickUp delivery card linking Figma component specs, mind map backup, and content copy table.', image: null }
    ]
  },
  {
    id: 'eduwork-investor-pitch-deck',
    num: '10',
    cats: 'growth',
    category: 'Business Strategy, Eduwork',
    status: 'Fundraising, NDA',
    title: 'Eduwork Investor Pitch Deck',
    role: 'Project Manager',
    timeline: '2024, Eduwork',
    cover: 'assets/projects/pitchdeck-investor.webp',
    coverAlt: 'Eduwork Investor Pitch Deck',
    summary: 'Developed a comprehensive investor pitch deck supporting a $2M fundraising ask — detailing Use of Funds (55.2% Product Dev, 29.6% Marketing, 15.2% Ops) and multi-segment EdTech revenue streams.',
    cardImpact: [
      '$2M fundraising ask & Use of Funds breakdown',
      '8-stream business model across Student, Mentor & Company'
    ],
    chips: ['Pitch Deck', 'Business Model', 'Figma', 'ClickUp'],
    links: [],
    nda: { tag: 'NDA', text: 'Deck under NDA — happy to present it live.' },
    overview: [
      'Comprehensive investor pitch deck developed at PT Eduwork.id to present the company\'s business plan, services, products, capital allocation, and multi-sided ecosystem connecting Students, Mentors, and Hiring Companies.'
    ],
    overviewPoints: [
      'Presents Eduwork’s business plan and its ecosystem of Students, Mentors, and Hiring Companies.',
      'The fundraising ask shown is US$2 million; the listed allocation is 55.2% product development, 29.6% marketing, and 15.2% operations.',
      'The revenue model documents a Rp 100,000 monthly student subscription and a 40%/60% mentor–platform revenue split.',
      'Other listed streams include Private Mentoring, Bootcamp, Video Course, 1-on-1 Consultation, Outsource, Headhunter, and Enterprise Services.',
      'The deck is under NDA and is available to present live.'
    ],
    challenge: [
      'Prospective investors came from diverse companies and backgrounds, requiring clear data storytelling, accessible financial terminology, and multi-segment EdTech revenue modeling—while coordinating PM, UI/UX, and Graphic Design contributors in ClickUp under NDA.'
    ],
    result: [
      'Delivered an executive-ready fundraising presentation for a $2M ask, featuring Use of Funds allocation (55.2% Product Development, 29.6% Marketing, 15.2% Operational) and a detailed IDR revenue stream model (Rp 100K/month subscription, 40%/60% mentor split, Private Mentoring, Bootcamp, Video Course, 1on1 Consultation, Outsource, Headhunter, and Enterprise Services).'
    ],
    keyStats: [
      { value: '$2M Ask', label: '55.2% Product, 29.6% Mktg, 15.2% Ops' },
      { value: '100K / mo', label: 'Core student subscription tier (IDR)' },
      { value: '8 Streams', label: 'B2C training & B2B talent revenue model' },
      { value: '40% / 60%', label: 'Mentor–platform revenue share flow' }
    ],
    technologies: [
      { group: 'STRATEGY', items: ['Pitch Deck', 'Business Model', 'Stakeholder'] },
      { group: 'DESIGN & MGMT', items: ['Figma', 'ClickUp'] }
    ],
    gallery: [
      { title: 'Investor Pitch Deck & Revenue Model', caption: 'Use of Funds ($2M allocation), Business Model Revenue Stream (Student–Mentor–Company), social ecosystem preview, and ClickUp coordination.', image: 'assets/projects/pitchdeck-investor.webp' },
      { title: 'Business & Revenue Model', caption: '[Gallery Slot 02] — Multi-sided IDR revenue streams spanning Private Mentoring (6–12M), Bootcamp (500K), Outsource (10–50M), and Headhunter (10–20M).', image: null },
      { title: 'Growth Metrics & Traction', caption: '[Gallery Slot 03] — Anonymized traction charts and social community growth metrics.', image: null },
      { title: 'Use of Funds Breakdown', caption: '[Gallery Slot 04] — $2M capital allocation across Product Development (55.2%), Marketing (29.6%), and Operational (15.2%).', image: null }
    ]
  },
  {
    id: 'vidio-login-ux',
    num: '11',
    cats: 'growth',
    category: 'Product Design, Vidio',
    status: 'Research & UX Strategy',
    title: 'Vidio Login UX Optimization',
    role: 'Product Designer',
    timeline: '2023, Vidio',
    cover: 'assets/projects/confidential.webp',
    coverAlt: 'Vidio Login UX Optimization',
    summary: 'Benchmarked user login challenges across platforms and designed data-driven UX improvements targeting a higher login success rate.',
    cardImpact: [
      '+17% login success rate (target)',
      'Data-driven UX strategy from benchmarking'
    ],
    chips: ['UX Research', 'Figma', 'A/B Testing', 'Benchmarking'],
    links: [],
    nda: { tag: 'Private', text: 'Vidio internal — design files on request.' },
    overview: [
      'Data-driven login UX research and optimization initiative at PT Vidio Dot Com, benchmarking cross-platform authentication challenges to increase login completion.'
    ],
    overviewPoints: [
      'Benchmarked authentication flows across platforms to identify login friction.',
      'Translated findings into data-driven UX hypotheses and proposed interface variants for A/B testing.',
      'The +17% login success-rate figure is a target in the project record, not a reported measured result.',
      'Research and design materials are internal to Vidio and available on request.'
    ],
    challenge: [
      'Identifying user friction across high-traffic OTT login flows and translating cross-platform benchmarks into clear, testable UX hypotheses.'
    ],
    result: [
      'Produced benchmarking analysis and data-driven UX improvement strategies targeting a +17% increase in login success rate.'
    ],
    keyStats: [
      { value: '+17% Target', label: 'Login success rate improvement' },
      { value: 'Benchmarking', label: 'Cross-platform auth flow audit' },
      { value: 'A/B Ready', label: 'Hypothesis-driven UI variants' },
      { value: 'OTT Scale', label: 'Designed for mass streaming users' }
    ],
    technologies: [
      { group: 'RESEARCH & TESTING', items: ['UX Research', 'A/B Testing', 'Benchmarking'] },
      { group: 'DESIGN', items: ['Figma'] }
    ],
    gallery: [
      { title: 'Confidential UX Case Study', caption: 'Vidio internal design files — available to present live on request.', image: 'assets/projects/confidential.webp' },
      { title: 'Competitor Benchmark Matrix', caption: '[Gallery Slot 02] — Upload a summary of the login flow benchmark matrix if available.', image: null },
      { title: 'Friction & Drop-off Audit', caption: '[Gallery Slot 03] — Upload a diagram of user authentication drop-off points if available.', image: null },
      { title: 'Proposed Auth Wireframes', caption: '[Gallery Slot 04] — Upload proposed login UX improvement wireframes if available.', image: null }
    ]
  },
  {
    id: 'vidio-express-bottomsheets',
    num: '12',
    cats: 'growth',
    category: 'CRM, Vidio',
    status: 'Production, Live Events',
    title: 'Vidio Express Bottomsheets (MoEngage)',
    role: 'CRM / Lifecycle PM',
    timeline: '2023, Vidio',
    cover: 'assets/projects/bottomsheets.webp',
    coverAlt: 'Vidio Express Bottomsheets',
    summary: 'Built in-app bottomsheets, modals, and countdown promo templates using HTML, CSS & JavaScript via MoEngage — including Vidio Express blockers (Device & Package), series offers (Merajut Dendam), onboarding, and subscription promos.',
    cardImpact: [
      '+40% increase in user participation',
      'Shipped for WC-U17, Vidio Express & Platinum promos'
    ],
    chips: ['MoEngage', 'HTML/CSS/JS', 'CRM', 'In-App'],
    links: [],
    nda: { tag: 'Private', text: 'Vidio internal build, assets not public.' },
    overview: [
      'Lifecycle/CRM in-app bottomsheets built with HTML, CSS, and JavaScript via MoEngage for Vidio Express: (1) Blocker Device for incompatible platforms, (2) Blocker Package for early-access episodes like Pertaruhan The Series 2 (Rp 5,000/episode), (3) Vidio Express Offers for Merajut Dendam (Rp 5,000 for Platinum/Diamond subscribers), and (4) Introduction of Vidio Express onboarding guide.',
      'Also implemented additional MoEngage in-app experiences including Diamond (Rp 59,000) vs. Platinum (Rp 39,000) package comparison cards, an Inbox migration tooltip ("Notifikasi kini menjadi Inbox"), a dual Big Match sports upgrade modal, and a live countdown flash-discount sheet (Platinum 30 Days at Rp 10,000).'
    ],
    overviewPoints: [
      'Built in-app experiences for MoEngage using HTML, CSS, and JavaScript.',
      'Vidio Express flows include a device compatibility blocker, a package blocker for early-access episodes, an offer for Merajut Dendam, and a two-step onboarding guide.',
      'The listed early-access and offer prices are Rp 5,000 per episode and Rp 5,000 for Platinum/Diamond subscribers.',
      'Additional work includes Diamond vs. Platinum comparison cards (Rp 59,000 vs. Rp 39,000), an Inbox migration tooltip, a Big Match upgrade modal, and a 30-day Platinum countdown offer at Rp 10,000.',
      'The recorded project result reports a 40% increase in user participation for high-traffic events and 100% on-time campaign delivery.'
    ],
    challenge: [
      'Developing lightweight, cross-device responsive HTML/CSS/JS templates inside MoEngage while enforcing device/subscription gating rules and coordinating with cross-functional "Super Teams" for high-traffic sports events (WC-U17 & BRI Liga 1).'
    ],
    result: [
      'Delivered a +40% increase in user participation for high-traffic events (WC-U17, Vidio Express) with 100% on-time delivery across 4 Vidio Express bottomsheets and multi-campaign MoEngage templates.'
    ],
    keyStats: [
      { value: '+40%', label: 'Increase in user participation' },
      { value: '100%', label: 'On-time campaign delivery' },
      { value: 'WC-U17', label: 'Live during major sports traffic' },
      { value: '8+ Templates', label: 'Bottomsheets, modals, tooltips & promos' }
    ],
    technologies: [
      { group: 'LIFECYCLE & CRM', items: ['MoEngage', 'CRM', 'In-App'] },
      { group: 'FRONTEND', items: ['HTML5', 'CSS3', 'JavaScript'] }
    ],
    gallery: [
      { title: 'Vidio Express Bottomsheets Suite', caption: 'Four HTML/CSS/JS bottomsheets: Device Blocker, Package Blocker (Pertaruhan The Series 2), Merajut Dendam Rp 5,000 offer, and 2-step onboarding guide.', image: 'assets/projects/bottomsheets.webp' },
      { title: 'Other MoEngage Implementations', caption: 'Diamond vs. Platinum comparison cards, Inbox feature-discovery tooltip, dual Big Match upgrade modal, and Platinum 30-Day Rp 10,000 countdown promo.', image: 'assets/projects/moengage.webp' },
      { title: 'Device & Package Blocker Rules', caption: '[Gallery Slot 03] — Conditional gating for incompatible devices vs. unsubscribed viewers (Rp 5,000/episode early access).', image: null },
      { title: 'Countdown Flash Promo Logic', caption: '[Gallery Slot 04] — Real-time JS countdown timer and Free vs. Platinum comparison table inside MoEngage.', image: null }
    ]
  },
  {
    id: 'vidio-promotional-banner',
    num: '13',
    cats: 'growth',
    category: 'Product Banner, Vidio',
    status: 'Campaign Assets',
    title: 'Vidio Promotional Banner Design',
    role: 'Visual / Product Designer',
    timeline: '2023, Vidio',
    cover: 'assets/projects/moengage.webp',
    coverAlt: 'Vidio Promotional Banner Design',
    summary: 'Designed promotional banners for EPL Big Match (Arsenal vs. Manchester United), BRI Liga 1 Super Big Match (Persija Jakarta vs. Persib Bandung), and Vidio Original Series (Virgin Mom 2) to drive Platinum & Premier League upgrades.',
    cardImpact: [
      'Live across EPL Big Match & BRI Liga 1 campaigns',
      'Featured in Vidio Original Series (Virgin Mom 2) promos'
    ],
    chips: ['Visual Design', 'Canva', 'Campaign', 'Conversion'],
    links: [],
    nda: { tag: 'Private', text: 'Campaign assets owned by Vidio.' },
    overview: [
      'Promotional banner suite designed at PT Vidio Dot Com for flagship sports and entertainment campaigns, deployed as in-app notifications and subscription upgrade prompts:',
      'Included the EPL In-App Big Match Banner (Arsenal vs. Manchester United, Sunday 3 Sept 2023) for Premier League upgrades, the BRI Liga 1 Super Big Match Banner (Persija Jakarta vs. Persib Bandung, Saturday 2 Sept 2023) for Platinum upgrades, and the Vidio Original Series Banner (Virgin Mom 2) promoting Platinum subscriptions.'
    ],
    overviewPoints: [
      'Designed in-app campaign banners for sports events and an original series, each tied to a subscription upgrade prompt.',
      'The EPL Big Match creative promoted Premier League upgrades for Arsenal vs. Manchester United (3 September 2023).',
      'The BRI Liga 1 Super Big Match creative promoted Platinum for Persija Jakarta vs. Persib Bandung (2 September 2023).',
      'A separate Virgin Mom 2 creative promoted Vidio Platinum.',
      'The portfolio describes these assets as deployed in Vidio in-app notification/modal flows.'
    ],
    challenge: [
      'Balancing strong visual clarity, matchday urgency, and clear Platinum/Premier League upgrade CTAs across tight weekly sports schedules and multi-placement mobile formats.'
    ],
    result: [
      'Shipped live promotional creatives deployed inside Vidio\'s in-app notification modals across EPL Big Match, BRI Liga 1 Super Big Match, and Vidio Original Series (Virgin Mom 2) campaigns.'
    ],
    keyStats: [
      { value: 'EPL Big Match', label: 'Arsenal vs. Man United upgrade banner' },
      { value: 'BRI Liga 1', label: 'Persija vs. Persib Platinum promo' },
      { value: 'Original Series', label: 'Virgin Mom 2 subscription creative' },
      { value: 'In-App Modals', label: 'Deployed in live upgrade flows' }
    ],
    technologies: [
      { group: 'VISUAL DESIGN', items: ['Visual Design', 'Canva'] },
      { group: 'GROWTH', items: ['Campaign', 'Conversion'] }
    ],
    gallery: [
      { title: 'In-App Sports Modal & Campaign Creatives', caption: 'Live MoEngage upgrade modal combining the EPL (Arsenal vs Man United) and BRI Liga 1 (Persija vs Persib) Big Match banners alongside Platinum/Diamond promo creatives.', image: 'assets/projects/moengage.webp' },
      { title: 'EPL In-App Big Match Banner', caption: '[Gallery Slot 02] — Arsenal vs. Manchester United (Minggu, 3 September 2023, 22.30 WIB) Premier League account upgrade banner.', image: null },
      { title: 'BRI Liga 1 Promotion Banner', caption: '[Gallery Slot 03] — Persija Jakarta vs. Persib Bandung (Sabtu, 2 September 2023, 15.00 WIB) Platinum subscription banner.', image: null },
      { title: 'Vidio Original Series Banner', caption: '[Gallery Slot 04] — Virgin Mom 2 promotional creative driving upgrades to a Vidio Platinum account.', image: null }
    ]
  },
  {
    id: 'bangkit-cloud-capstone',
    num: '14',
    cats: 'erp',
    category: 'Cloud, Bangkit Academy',
    status: 'Distinction, 94.35/100',
    title: 'Cloud Computing Capstone Project',
    role: 'Cloud Engineer (Cohort)',
    timeline: '2023, Bangkit Academy',
    cover: 'assets/projects/bangkit.webp',
    coverAlt: 'Cloud Computing Capstone Project',
    summary: 'Top 50 in Pitch Your Capstone Project Challenge and Top 68 in Capstone Product-Based category at Bangkit Academy 2023. Graduated with Distinction.',
    cardImpact: [
      'Graduate with Distinction — 94.35/100',
      'Top 50 in Pitch Your Capstone Challenge'
    ],
    chips: ['GCP', 'Ansible', 'Cloud Automation', 'Google Certified'],
    links: [],
    nda: { tag: 'On request', text: 'Capstone repo available on request.' },
    overview: [
      'Product-based Cloud Computing Capstone Project completed during Bangkit Academy 2023 Batch 1, applying Google Cloud infrastructure and automation alongside cross-disciplinary team members.'
    ],
    overviewPoints: [
      'Completed as a product-based Cloud Computing capstone in Bangkit Academy 2023 Batch 1.',
      'The project record lists Google Cloud infrastructure and Ansible-based automation among the work and technologies.',
      'The portfolio records a final score of 94.35/100 and graduation with Distinction.',
      'Recorded recognitions: Top 50 in the Pitch Your Capstone Project Challenge, Top 68 in the Product-Based Capstone category, and Top 5 in the Time Management Challenge.',
      'The capstone repository is available on request.'
    ],
    challenge: [
      'Designing and automating reliable cloud services within cohort deadlines while integrating with multidisciplinary product tracks and preparing a competitive capstone pitch.'
    ],
    result: [
      'Ranked Top 50 in the Pitch Your Capstone Project Challenge and Top 68 in Capstone Product-Based, graduating with Distinction (94.35 / 100) and earning Top 5 in the Time Management Challenge.'
    ],
    keyStats: [
      { value: '94.35 / 100', label: 'Graduate with Distinction' },
      { value: 'Top 50', label: 'Pitch Your Capstone Challenge' },
      { value: 'Top 68', label: 'Product-Based Capstone category' },
      { value: 'Top 5', label: 'Time Management Challenge award' }
    ],
    technologies: [
      { group: 'CLOUD & INFRA', items: ['Google Cloud', 'Ansible', 'Cloud Automation'] },
      { group: 'CREDENTIAL', items: ['Google Certified'] }
    ],
    gallery: [
      { title: 'Bangkit Academy Capstone', caption: 'Cloud Computing capstone project documentation at Bangkit Academy 2023.', image: 'assets/projects/bangkit.webp' },
      { title: 'GCP Architecture Diagram', caption: '[Gallery Slot 02] — Upload the Google Cloud architecture diagram for the capstone project if available.', image: null },
      { title: 'API & Deployment Automation', caption: '[Gallery Slot 03] — Upload a screenshot of cloud service / Ansible configuration if available.', image: null },
      { title: 'Capstone Pitch Deck', caption: '[Gallery Slot 04] — Upload highlights from the Top 50 Pitch Challenge presentation if available.', image: null }
    ]
  }
];
