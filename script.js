/**
 * DH101 Digital Humanities Portfolio - Ellie Garofalo
 * Interactive Scripts: Theme System, Makes Catalog, Search & Filters, Modal Viewer, CV Printing
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Theme Management (Light / Dark Mode with Persistence & System Preference)
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('theme-toggle');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

  // Determine initial theme
  const savedTheme = localStorage.getItem('dh101-theme');
  const initialTheme = savedTheme || (prefersDarkScheme.matches ? 'dark' : 'light');
  setTheme(initialTheme);

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dh101-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  // Listen for OS theme changes if user hasn't explicitly set preference
  prefersDarkScheme.addEventListener('change', (e) => {
    if (!localStorage.getItem('dh101-theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // --------------------------------------------------------------------------
  // 2. Mobile Navigation Toggle
  // --------------------------------------------------------------------------
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileNavToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking any nav link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. Makes Data Catalog (Weeks 1 to 13)
  // --------------------------------------------------------------------------
  const makesData = [
    {
      id: 'week01',
      week: 1,
      weekLabel: 'Week 1',
      title: 'Reverse Engineering',
      category: 'systems',
      categoryLabel: 'Systems & Hardware',
      icon: '⚙️',
      file: 'makes/week01.md',
      desc: 'Dissecting technical systems, everyday technologies, and computational black boxes to understand their underlying architecture and affordances.',
      reflectionPrompt: 'What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?',
      artifactDesc: 'Physical or digital reverse engineering dissection, annotated breakdown of a system, mechanism, or interface.',
      processNotes: 'Deconstructed the chosen object/system step-by-step, documented component linkages, interface layers, and mechanical or computational logic.',
      attributionTools: 'Hand tools / Inspect element / Markdown documentation',
      attributionAI: 'Used for conceptual brainstorming and drafting technical definitions'
    },
    {
      id: 'week03',
      week: 3,
      weekLabel: 'Week 3',
      title: 'Selfie & Identity',
      category: 'media',
      categoryLabel: 'Visual & Media',
      icon: '🤳',
      file: 'makes/week03.md',
      desc: 'Investigating digital representations of the self, algorithmic curation, biometric portraiture, and how digital identities are constructed.',
      reflectionPrompt: 'What does “authenticity” mean when identity is co-constructed with AI?',
      artifactDesc: 'An experimental self-portrait, AI-prompted identity exploration, or algorithmic selfie artifact examining identity metrics.',
      processNotes: 'Explored portrait prompts, facial recognition distortions, or visual self-framing across algorithmic lenses.',
      attributionTools: 'Image Generation Tools / Photo editing / Style Transfer',
      attributionAI: 'Generated synthetic portrait variations based on personal prompts'
    },
    {
      id: 'week04',
      week: 4,
      weekLabel: 'Week 4',
      title: 'Comic & Storytelling',
      category: 'narrative',
      categoryLabel: 'Narrative & Storytelling',
      icon: '💬',
      file: 'makes/week04.md',
      desc: 'Multimodal storytelling through sequential art, exploring panels, gutters, dialogue, and generative narrative pacing.',
      reflectionPrompt: 'Is AI a collaborator, tool, or plagiarist in storytelling?',
      artifactDesc: 'A multi-panel comic strip or graphic sequence merging visual design and narrative storytelling.',
      processNotes: 'Scripted narrative beats, designed panel layout, juxtaposed text and visual elements to create tension and narrative progression.',
      attributionTools: 'Comic formatting tools / Vector graphics / Generative imagery',
      attributionAI: 'Co-created panel concepts or dialogue iterations'
    },
    {
      id: 'week05',
      week: 5,
      weekLabel: 'Week 5',
      title: 'GIF & Remix Culture',
      category: 'media',
      categoryLabel: 'Visual & Media',
      icon: '🎞️',
      file: 'makes/week05.md',
      desc: 'Exploring loop aesthetics, internet micro-narratives, appropriation, and remix theory through the medium of the animated GIF.',
      reflectionPrompt: 'How does AI alter authorship and remix culture? Who owns AI-made art?',
      artifactDesc: 'Original looped GIF animation or remixed cultural artifact examining temporal rhythm and repetition.',
      processNotes: 'Extracted source clips, manipulated frame rates, color curves, and rhythmic loop points for affective resonance.',
      attributionTools: 'FFmpeg / Photoshop / Giphy / Video editors',
      attributionAI: 'Interpolated frames or styled visual textures'
    },
    {
      id: 'week06',
      week: 6,
      weekLabel: 'Week 6',
      title: 'Text & Distant Reading',
      category: 'narrative',
      categoryLabel: 'Text & Distant Reading',
      icon: '📊',
      file: 'makes/week06.md',
      desc: 'Computational literary analysis applying quantitative textual tools, word frequencies, n-grams, and corpus linguistics across large text archives.',
      reflectionPrompt: 'What do we gain/lose when machines “read” literature for us?',
      artifactDesc: 'Interactive corpus visualization, concordance analysis, word cloud matrix, or vocabulary shift map.',
      processNotes: 'Cleaned corpus text, normalized stop-words, executed frequency distributions, and interpreted textual outliers.',
      attributionTools: 'Voyant Tools / Python NLTK / AntConc / Markdown',
      attributionAI: 'Assisted in interpreting cluster patterns and anomaly identification'
    },
    {
      id: 'week07',
      week: 7,
      weekLabel: 'Week 7',
      title: 'Mapping AI Worlds',
      category: 'systems',
      categoryLabel: 'Systems & Geography',
      icon: '🗺️',
      file: 'makes/week07.md',
      desc: 'Spatial humanities and critical cartography mapping the physical, undersea, and sovereign geographies of server farms, cables, and compute.',
      reflectionPrompt: 'How does AI reshape global geographies of power, labor, and environment?',
      artifactDesc: 'Geographic or conceptual map visualizing physical infrastructures, data centers, fiber-optic routes, or global compute nodes.',
      processNotes: 'Gathered geographic coordinates of data infrastructure, contextualized geopolitical boundaries, and mapped supply chain hubs.',
      attributionTools: 'StoryMapJS / Leaflet / GIS mapping tools',
      attributionAI: 'Queried for infrastructure dataset sources and geocoding'
    },
    {
      id: 'week08',
      week: 8,
      weekLabel: 'Week 8',
      title: 'Networks of Knowledge & Power',
      category: 'systems',
      categoryLabel: 'Systems & Networks',
      icon: '🕸️',
      file: 'makes/week08.md',
      desc: 'Network graph theory visualizing relational data, node centralities, community detection, and institutional power relationships.',
      reflectionPrompt: 'Who is visible/invisible in AI networks? How does visualization reveal or obscure power?',
      artifactDesc: 'Interactive node-edge graph visualization displaying epistemic networks, citation flows, or organizational ties.',
      processNotes: 'Structured node and edge tables, calculated modularity and betweenness centrality, styled cluster topology.',
      attributionTools: 'Gephi / Kumu / NetworkX / Graphviz',
      attributionAI: 'Parsed relationship data into CSV edge lists'
    },
    {
      id: 'week09',
      week: 9,
      weekLabel: 'Week 9',
      title: 'Bots & Generators',
      category: 'narrative',
      categoryLabel: 'Bots & Generative Text',
      icon: '🤖',
      file: 'makes/week09.md',
      desc: 'Building automated chatbots, generative poetry grammars (Tracery), and algorithmic conversational agents.',
      reflectionPrompt: 'What is creativity when AI can generate endlessly? Where is the human in generative work?',
      artifactDesc: 'Functional chatbot, rule-based text generator, or automated literary engine.',
      processNotes: 'Authored contextual grammar rules, vocabulary banks, and prompt chains to produce dynamic contextual text.',
      attributionTools: 'Tracery / Cheap Bots Done Quick / Botpress / Python',
      attributionAI: 'Engineered prompt trees and tested edge-case conversation responses'
    },
    {
      id: 'week10',
      week: 10,
      weekLabel: 'Week 10',
      title: 'Games & Play',
      category: 'narrative',
      categoryLabel: 'Interactive & Games',
      icon: '🎮',
      file: 'makes/week10.md',
      desc: 'Critical game design, interactive fiction, player agency, branching narrative structures, and ludonarrative coherence.',
      reflectionPrompt: 'How does AI change our relationship to play, rules, and narrative?',
      artifactDesc: 'Playable text adventure, Twine interactive game, or rules-based procedural playful artifact.',
      processNotes: 'Mapped choice branches, state variables, inventory or morality tracking, and interactive payoff nodes.',
      attributionTools: 'Twine (Harlowe/SugarCube) / Bitsy / Ink / HTML5',
      attributionAI: 'Drafted descriptive branching passages and logic syntax'
    },
    {
      id: 'week11',
      week: 11,
      weekLabel: 'Week 11',
      title: 'AI & Labor',
      category: 'critical',
      categoryLabel: 'Critical AI & Labor',
      icon: '👥',
      file: 'makes/week11.md',
      desc: 'Investigating the hidden human labor powering machine intelligence: data annotation, RLHF annotators, content moderation, and platform workers.',
      reflectionPrompt: 'Who does the invisible work of AI, and who profits from it?',
      artifactDesc: 'Critical investigation, speculative worker interface, or multimedia essay tracing invisible data labor.',
      processNotes: 'Synthesized testimonies and pricing structures from microwork platforms; critiqued the rhetoric of "automated" intelligence.',
      attributionTools: 'Research datasets / Visual diagrams / Web scrapers',
      attributionAI: 'Compared marketing claims against labor disclosures'
    },
    {
      id: 'week12',
      week: 12,
      weekLabel: 'Week 12',
      title: 'AI & Ecology',
      category: 'critical',
      categoryLabel: 'Critical AI & Ecology',
      icon: '🌱',
      file: 'makes/week12.md',
      desc: 'Analyzing the material footprint of compute: water cooling, carbon intensity, rare earth mineral extraction, and electronic obsolescence.',
      reflectionPrompt: 'Is AI sustainable? What ecological trade-offs are we willing to accept?',
      artifactDesc: 'Ecological audit, carbon estimation dashboard, or speculative artifact on the environmental cost of a single prompt.',
      processNotes: 'Calculated GPU compute wattage and water consumption benchmarks; mapped lithium and cobalt extraction chains.',
      attributionTools: 'ML CO2 Impact Calculator / Lifecycle Analysis models',
      attributionAI: 'Synthesized environmental research papers and energy conversion rates'
    },
    {
      id: 'week13',
      week: 13,
      weekLabel: 'Week 13',
      title: 'Futures of AI & Humanity',
      category: 'critical',
      categoryLabel: 'Critical AI & Speculation',
      icon: '🔮',
      file: 'makes/week13.md',
      desc: 'Speculative design and future scenarios questioning alignment, algorithmic governance, digital commons, and humanistic agency.',
      reflectionPrompt: 'Do we imagine AI futures as utopian, dystopian, or something in between? What do those visions reveal about us?',
      artifactDesc: 'Speculative manifesto, futuristic design fiction artifact, or interactive future scenario matrix.',
      processNotes: 'Synthesized semester-long technical and humanistic concepts into a forward-looking design scenario.',
      attributionTools: 'Speculative Fiction / Prototyping / Visual Manifesto',
      attributionAI: 'Debated alternative future scenarios and ethical edge-cases'
    }
  ];

  // --------------------------------------------------------------------------
  // 4. Render Makes Grid
  // --------------------------------------------------------------------------
  const makesGrid = document.getElementById('makes-grid');
  const searchInput = document.getElementById('makes-search');
  const filterBtns = document.querySelectorAll('.filter-btn');

  let activeCategory = 'all';
  let searchQuery = '';

  function renderMakes() {
    if (!makesGrid) return;

    const filtered = makesData.filter(make => {
      const matchesCategory = activeCategory === 'all' || make.category === activeCategory;
      const matchesSearch = !searchQuery ||
        make.title.toLowerCase().includes(searchQuery) ||
        make.desc.toLowerCase().includes(searchQuery) ||
        make.weekLabel.toLowerCase().includes(searchQuery) ||
        make.categoryLabel.toLowerCase().includes(searchQuery);

      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      makesGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-subtle);">
          <p style="font-size: 1.2rem; font-weight: 600; margin-bottom: 8px;">No makes found</p>
          <p style="font-size: 0.95rem;">Try adjusting your search terms or filter selection.</p>
        </div>
      `;
      return;
    }

    makesGrid.innerHTML = filtered.map(make => `
      <article class="make-card" data-category="${make.category}">
        <div class="make-card-banner">
          <div class="banner-pattern"></div>
          <div class="banner-icon">${make.icon}</div>
        </div>
        <div class="make-card-body">
          <div class="make-meta-row">
            <span class="make-week-badge">${make.weekLabel}</span>
            <span class="make-category-badge">${make.categoryLabel}</span>
          </div>
          <h3 class="make-card-title">${make.title}</h3>
          <p class="make-card-desc">${make.desc}</p>
          <div class="make-sections-checklist">
            <span class="section-pill" title="Artifact description">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              The Artifact
            </span>
            <span class="section-pill" title="Process notes">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              Process Notes
            </span>
            <span class="section-pill" title="Weekly reflection">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              Reflection
            </span>
            <span class="section-pill" title="Attribution & AI use">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              AI Attribution
            </span>
          </div>
        </div>
        <div class="make-card-footer">
          <button class="btn btn-primary btn-sm view-make-btn" data-id="${make.id}">
            Explore Make
          </button>
          <a href="${make.file}" class="file-link" title="View source markdown file" target="_blank" rel="noopener">
            <span>${make.file}</span>
            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </a>
        </div>
      </article>
    `).join('');

    // Reattach modal triggers
    document.querySelectorAll('.view-make-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const make = makesData.find(m => m.id === id);
        if (make) openMakeModal(make);
      });
    });
  }

  // Filter clicks
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-filter') || 'all';
      renderMakes();
    });
  });

  // Search input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderMakes();
    });
  }

  renderMakes();

  // --------------------------------------------------------------------------
  // 5. Make Detail Modal Viewer
  // --------------------------------------------------------------------------
  const modalOverlay = document.getElementById('make-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalWeek = document.getElementById('modal-week');
  const modalTitle = document.getElementById('modal-title');
  const modalArtifactDesc = document.getElementById('modal-artifact-desc');
  const modalProcessNotes = document.getElementById('modal-process-notes');
  const modalReflectionPrompt = document.getElementById('modal-reflection-prompt');
  const modalToolsUsed = document.getElementById('modal-tools-used');
  const modalAiUse = document.getElementById('modal-ai-use');
  const modalSourceLink = document.getElementById('modal-source-link');

  function openMakeModal(make) {
    if (!modalOverlay) return;

    modalWeek.textContent = `${make.weekLabel} • ${make.categoryLabel}`;
    modalTitle.textContent = `${make.icon} ${make.title}`;
    modalArtifactDesc.textContent = make.artifactDesc;
    modalProcessNotes.textContent = make.processNotes;
    modalReflectionPrompt.textContent = make.reflectionPrompt;
    modalToolsUsed.textContent = make.attributionTools;
    modalAiUse.textContent = make.attributionAI;
    modalSourceLink.href = make.file;
    modalSourceLink.textContent = `Open ${make.file}`;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeMakeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeMakeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeMakeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeMakeModal();
    }
  });

  // --------------------------------------------------------------------------
  // 6. Print CV Action
  // --------------------------------------------------------------------------
  const printCvBtn = document.getElementById('print-cv-btn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // --------------------------------------------------------------------------
  // 7. Active Scroll Spy Navigation
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
});

