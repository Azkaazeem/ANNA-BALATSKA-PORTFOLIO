const PROJECTS = [
  {
    id: 'mintquery',
    title: 'MintQuery',
    subtitle: 'Interactive SQL Learning Platform',
    badge: 'AI & SQL PRODUCT',
    category: 'product',
    featured: true,
    metric: 'FOUNDER & BUILDER',
    image: 'assets/images/project-mintquery-dark.svg?v=7',
    description:
      'Founded and built MintQuery — an interactive SQL learning application and guide system designed to help analysts and engineers master real-world JOINs, aggregations, window functions, and NULL handling directly in the browser.',
    highlights: [
      'Bite-sized interactive SQL challenges with instant feedback',
      'Practical curriculum covering JOINs, GROUP BY, HAVING & NULLs',
      'Clean editorial UI focused on high learner retention'
    ],
    stack: ['SQL', 'Product Strategy', 'Interactive EdTech', 'UX Architecture'],
    liveUrl: 'https://mintquery.app',
    liveLabel: 'Visit MintQuery',
    githubUrl: 'https://github.com/AnnaAnastasy'
  },
  {
    id: 'brazil-ecommerce',
    title: 'Brazil E-Commerce NLP',
    subtitle: 'Customer Review Sentiment & ML',
    badge: 'NLP & ML',
    category: 'nlp',
    featured: true,
    metric: '100K+ ORDERS',
    image: 'assets/images/project-ecommerce-dark.svg?v=7',
    description:
      'End-to-end exploratory data analysis, Portuguese text preprocessing, NLP sentiment extraction, and predictive modeling on Brazilian e-commerce customer reviews.',
    highlights: [
      'Combined EDA, TF-IDF NLP pipelines, and classification models',
      'Identified logistics bottlenecks driving negative review scores',
      'Published as a featured Kaggle Notebook & open-source repository'
    ],
    stack: ['Python', 'NLP', 'Scikit-Learn', 'Pandas', 'Seaborn'],
    githubUrl: 'https://github.com/AnnaAnastasy/Brazil-E-Commerce',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/brazilian-e-commerce-eda-nlp-ml'
  },
  {
    id: 'credit-card-fraud',
    title: 'Credit Card Fraud Detection',
    subtitle: 'Imbalanced Anomaly ML Pipeline',
    badge: 'ANOMALY ML',
    category: 'ml',
    featured: true,
    metric: '0.994 ROC-AUC',
    image: 'assets/images/project-fraud-ml.svg?v=7',
    description:
      'Machine learning anomaly detection system engineered to catch fraudulent credit card transactions under severe class imbalance using SMOTE and XGBoost.',
    highlights: [
      'Addressed extreme class imbalance with SMOTE & stratified validation',
      'Benchmarked multiple classifiers with ROC-AUC and PR-AUC metrics',
      'Minimized false positives while maximizing fraud capture rate'
    ],
    stack: ['Python', 'Anomaly Detection', 'XGBoost', 'Scikit-Learn', 'SMOTE'],
    githubUrl: 'https://github.com/AnnaAnastasy/Anomaly-Detection-Credit-Card-Fraud',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/anomaly-detection-credit-card-fraud'
  },
  {
    id: 'mnist-cnn',
    title: 'Digit Recognizer CNN',
    subtitle: 'Deep Learning Vision (MNIST)',
    badge: 'DEEP LEARNING',
    category: 'nlp',
    featured: false,
    metric: '99.51% ACCURACY',
    miniStats: { headline: '99.51%', label: 'Kaggle MNIST CNN Validation Accuracy', bars: [68, 76, 84, 91, 96, 99] },
    description: 'Convolutional Neural Network trained on MNIST achieving 0.99514 accuracy on Kaggle.',
    highlights: ['Multi-layer CNN with BatchNorm & Dropout', '0.99514 Kaggle competition score', 'Full error analysis'],
    stack: ['Deep Learning', 'CNN', 'PyTorch', 'Computer Vision'],
    githubUrl: 'https://github.com/AnnaAnastasy/Digit-Recognizer-MNIST'
  },
  {
    id: 'mental-health-nlp',
    title: 'Mental Health Sentiment NLP',
    subtitle: '7-Class Text Classification',
    badge: 'NLP & ML',
    category: 'nlp',
    featured: false,
    metric: '7 CLASSES',
    miniStats: { headline: '7 CLASSES', label: 'Multi-Class NLP Early Detection', bars: [72, 85, 64, 90, 78, 88] },
    description: 'NLP and ML pipeline classifying textual data into seven distinct mental health categories.',
    highlights: ['Tokenized large-scale clinical & social text', 'Multi-class precision/recall evaluation', 'Interpretable insights'],
    stack: ['NLP', 'Text Classification', 'Scikit-Learn', 'Python'],
    githubUrl: 'https://github.com/AnnaAnastasy/Sentiment-Analysis-NLP-ML',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/mental-health-sentiment-analysis-nlp-ml'
  },
  {
    id: 'movie-recommender',
    title: 'Movie Recommendation Engine',
    subtitle: 'Neural Networks & Filtering',
    badge: 'NEURAL NETS',
    category: 'product',
    featured: false,
    metric: 'NEURAL CF',
    miniStats: { headline: 'NEURAL CF', label: 'Hybrid Rating & Embedding Engine', bars: [60, 74, 82, 88, 93, 95] },
    description: 'Personalized movie recommendation system combining neural networks and content-based filtering.',
    highlights: ['Neural embedding layers for user-item affinity', 'Hybrid content + collaborative filtering', 'RMSE & top-N evaluation'],
    stack: ['Neural Networks', 'Recommender Systems', 'Python'],
    githubUrl: 'https://github.com/AnnaAnastasy/Movie-Recommendation-System',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/movie-magic-data-driven-recommendations/notebook'
  },
  {
    id: 'heart-attack-ml',
    title: 'Heart Attack Risk Prediction',
    subtitle: 'Healthcare EDA & Classification',
    badge: 'HEALTHCARE ML',
    category: 'ml',
    featured: false,
    metric: 'CLINICAL ML',
    miniStats: { headline: 'CLINICAL', label: 'LazyPredict & KNN Risk Stratification', bars: [65, 79, 86, 84, 92, 90] },
    description: 'Healthcare analytics evaluating cardiovascular risk factors through EDA and ML classification.',
    highlights: ['Benchmarked 25+ classifiers via LazyPredict', 'Biomarker correlation heatmaps', 'High-recall patient screening'],
    stack: ['Medical Analysis', 'KNN', 'LazyPredict', 'Python'],
    githubUrl: 'https://github.com/AnnaAnastasy/Heart-Attack-Predictions',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/heart-attack-eda-and-modeling'
  },
  {
    id: 'consumer-clustering',
    title: 'Consumer Behavior Clustering',
    subtitle: 'K-Means Customer Segmentation',
    badge: 'UNSUPERVISED',
    category: 'analytics',
    featured: false,
    metric: 'K-MEANS',
    miniStats: { headline: 'K-MEANS', label: 'Actionable Marketing Personas', bars: [88, 70, 94, 62, 81, 76] },
    description: 'Segmented consumer purchasing data into behavioral clusters using K-Means for targeted marketing.',
    highlights: ['Elbow Method & Silhouette optimization', 'Actionable marketing personas', 'Cluster visualization maps'],
    stack: ['K-Means', 'Unsupervised ML', 'EDA', 'Seaborn'],
    githubUrl: 'https://github.com/AnnaAnastasy/Consumer-Behavior-Clustering',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/consumer-behavior-cluster-analysis-kmeans'
  },
  {
    id: 'flood-regression',
    title: 'Flood Risk Regression',
    subtitle: 'Environmental Forecasting (XGBoost)',
    badge: 'REGRESSION',
    category: 'ml',
    featured: false,
    metric: 'XGBOOST',
    miniStats: { headline: 'XGBOOST', label: 'Environmental Flood Risk Modeling', bars: [70, 75, 81, 87, 92, 96] },
    description: 'Predictive regression modeling for flood risk using Linear, Polynomial, SGDRegressor, and XGBoost.',
    highlights: ['Hydrological feature engineering', 'Gradient-boosted ensemble tuning', 'Cross-fold validation'],
    stack: ['XGBoost', 'Regression', 'Scikit-Learn'],
    githubUrl: 'https://github.com/AnnaAnastasy/Regression-Project-Flood-Prediction',
    kaggleUrl: 'https://www.kaggle.com/code/annastasy/ps4e5-regression-with-flood-prediction'
  }
];

const SKILLS_LEFT = [
  { name: 'PYTORCH / DEEP LEARNING', pct: 95 },
  { name: 'XGBOOST / CATBOOST', pct: 94 },
  { name: 'NLP & SENTIMENT AI', pct: 92 },
  { name: 'COMPUTER VISION (CNNs)', pct: 96 }
];

const SKILLS_RIGHT = [
  { name: 'PYTHON / PANDAS / NUMPY', pct: 98 },
  { name: 'SQL / MINTQUERY ENGINE', pct: 97 },
  { name: 'AI PRODUCT MANAGEMENT', pct: 93 },
  { name: 'EDA & DATA STORYTELLING', pct: 95 }
];

const SERVICES = [
  { icon: '01', title: 'Predictive ML & Anomaly Detection', desc: 'Fraud detection, risk scoring, and tabular modeling with XGBoost & CatBoost.' },
  { icon: '02', title: 'NLP & Sentiment Intelligence', desc: 'Multi-class text classification, customer review mining, and TF-IDF/LLM pipelines.' },
  { icon: '03', title: 'Deep Learning & Vision', desc: 'Convolutional Neural Networks and recommender embeddings built in PyTorch.' },
  { icon: '04', title: 'AI Product Strategy (0→1)', desc: 'Translating ML research into user-facing products like MintQuery & StrataScratch.' },
  { icon: '05', title: 'SQL & Data Architecture', desc: 'Production analytics queries, database modeling, and interactive SQL systems.' },
  { icon: '06', title: 'EDA & Leakage Audits', desc: 'Kaggle Grandmaster-level exploratory analysis and rigorous validation pipelines.' }
];

/* =========================================
   1. LENIS + GSAP SMOOTH SCROLL & COUNTERS
========================================= */
let lenis = null;
if (window.gsap) {
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (window.ScrollToPlugin) gsap.registerPlugin(ScrollToPlugin);
}

if (window.Lenis && window.gsap && window.ScrollTrigger) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId && targetId.length > 1) {
      const el = document.querySelector(targetId);
      if (el) {
        e.preventDefault();
        if (lenis) lenis.scrollTo(el, { offset: -70 });
        else if (window.gsap && window.ScrollToPlugin) gsap.to(window, { duration: 1, scrollTo: { y: el, offsetY: 70 }, ease: 'power3.inOut' });
        else el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0}%`;
});

/* =========================================
   2. 1-TYPE SCALING CURSOR
========================================= */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  const renderCursor = () => {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(renderCursor);
  };
  renderCursor();

  const bindCursorTargets = () => {
    document.querySelectorAll('a, button, .project-card').forEach((el) => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = '1';
      el.addEventListener('mouseenter', () => {
        cursorRing.classList.add('hovered');
        cursorDot.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('hovered');
        cursorDot.classList.remove('hovered');
      });
    });
  };
  bindCursorTargets();
  window.__bindCursorTargets = bindCursorTargets;
}

/* =========================================
   3. RENDER SKILLS, SERVICES & SLIDES
========================================= */
function renderSkillBars(containerId, items) {
  document.getElementById(containerId).innerHTML = items
    .map(
      (s) => `
    <div>
      <div class="skill-row-head"><span>${s.name}</span><span class="lime-text">${s.pct}%</span></div>
      <div class="skill-track"><div class="skill-fill" style="width:${s.pct}%"></div></div>
    </div>`
    )
    .join('');
}
renderSkillBars('skillsColLeft', SKILLS_LEFT);
renderSkillBars('skillsColRight', SKILLS_RIGHT);

document.getElementById('servicesGrid').innerHTML = SERVICES.map(
  (s) => `
  <div class="service-card">
    <div class="svc-icon">${s.icon}</div>
    <h3>${s.title}</h3>
    <p>${s.desc}</p>
  </div>`
).join('');

document.getElementById('flagshipSlidesWrapper').innerHTML = PROJECTS.slice(0, 3)
  .map(
    (p) => `
  <div class="swiper-slide">
    <div class="flagship-slide">
      <div class="slide-media"><img src="${p.image}" alt="${p.title}" /></div>
      <div class="slide-content">
        <span class="slide-eyebrow">${p.badge} · ${p.metric}</span>
        <h3 class="slide-title">${p.title}</h3>
        <p class="slide-desc">${p.description}</p>
        <div class="slide-metrics">${p.stack.map((s) => `<span class="slide-metric-chip">${s}</span>`).join('')}</div>
        <div><button type="button" class="btn-ui btn-lime-ui slide-open-btn" data-id="${p.id}">INSPECT CASE STUDY →</button></div>
      </div>
    </div>
  </div>`
  )
  .join('');

if (window.Swiper) {
  new Swiper('.flagship-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    speed: 650,
    autoplay: { delay: 5000, disableOnInteraction: true },
    pagination: { el: '.swiper-pagination', clickable: true }
  });
}

document.querySelectorAll('.slide-open-btn').forEach((b) => b.addEventListener('click', () => openModal(b.dataset.id)));

/* =========================================
   4. GSAP ENTRANCE & NUMBER COUNTERS
========================================= */
if (window.gsap) {
  gsap.from('.gs-hero', { y: 26, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out' });
  gsap.from('.gs-hero-visual', { scale: 0.92, opacity: 0, duration: 1, delay: 0.15, ease: 'power3.out' });

  if (window.ScrollTrigger) {
    gsap.to('#heroParallax', {
      y: -26,
      ease: 'none',
      scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true }
    });

    gsap.utils.toArray('.gs-fade-up').forEach((el) => {
      gsap.from(el, { y: 24, opacity: 0, duration: 0.75, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
    });

    document.querySelectorAll('.gs-count').forEach((el) => {
      const target = parseFloat(el.dataset.target || '0');
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const counter = { val: 0 };

      gsap.to(counter, {
        val: target,
        duration: 1.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          const formatted = decimals > 0 ? counter.val.toFixed(decimals) : Math.round(counter.val);
          el.textContent = `${prefix}${formatted}${suffix}`;
        },
        onComplete: () => {
          el.textContent = `${prefix}${decimals > 0 ? target.toFixed(decimals) : target}${suffix}`;
        }
      });
    });
  }
}

/* =========================================
   5. PROJECTS GRID & MULTI-MODALS
========================================= */
let activeFilter = 'all';
let showAllProjects = false;
const projectsGrid = document.getElementById('projectsGrid');
const toggleAllBtn = document.getElementById('toggleAllProjectsBtn');
const filterPills = document.querySelectorAll('.filter-pill');

function buildMiniMockupMarkup(project) {
  const stats = project.miniStats || { headline: project.metric, label: project.subtitle, bars: [65, 80, 72, 92, 84, 96] };
  const barsHtml = stats.bars.map((h, i) => `<div class="mini-bar ${i >= stats.bars.length - 2 ? 'active' : ''}" style="height:${h}%"></div>`).join('');
  return `<div class="mini-mockup"><div class="mini-window"><div><div class="mini-metric-big">${stats.headline}</div><div class="mini-metric-sub">${stats.label}</div></div><div class="mini-bars">${barsHtml}</div></div></div>`;
}

function renderProjects() {
  let list = PROJECTS;
  if (activeFilter !== 'all') list = PROJECTS.filter((p) => p.category === activeFilter);
  else if (!showAllProjects) list = PROJECTS.filter((p) => p.featured);

  projectsGrid.innerHTML = list
    .map((p) => {
      const visual = p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />` : buildMiniMockupMarkup(p);
      return `
        <article class="project-card" data-id="${p.id}" tabindex="0" role="button">
          <div class="project-thumb"><span class="project-badge">${p.badge}</span>${visual}</div>
          <div class="project-card-footer">
            <div><h3 class="project-card-title">${p.title}</h3><p class="project-card-sub">${p.subtitle}</p></div>
            <span class="card-arrow-btn" aria-hidden="true">↗</span>
          </div>
        </article>`;
    })
    .join('');

  document.querySelectorAll('.project-card').forEach((card) => {
    const open = () => openModal(card.dataset.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });

  if (window.__bindCursorTargets) window.__bindCursorTargets();
  const btnSpan = toggleAllBtn.querySelector('span');
  btnSpan.textContent = activeFilter !== 'all' ? 'Show All (9) →' : (showAllProjects ? 'Show Featured (3) →' : 'View All (9) →');
}

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    activeFilter = pill.dataset.filter;
    renderProjects();
  });
});

toggleAllBtn.addEventListener('click', () => {
  if (activeFilter !== 'all') {
    activeFilter = 'all';
    showAllProjects = true;
    filterPills.forEach((p) => p.classList.toggle('active', p.dataset.filter === 'all'));
  } else {
    showAllProjects = !showAllProjects;
  }
  renderProjects();
});

const projectModal = document.getElementById('projectModal');
const pitchModal = document.getElementById('pitchModal');
const contactModal = document.getElementById('contactModal');

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById('modalVisualWrap').innerHTML = p.image ? `<img src="${p.image}" alt="${p.title}" />` : buildMiniMockupMarkup(p);
  document.getElementById('modalCategory').textContent = p.badge;
  document.getElementById('modalMetric').textContent = p.metric;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalDesc').textContent = p.description;
  document.getElementById('modalHighlights').innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
  document.getElementById('modalStack').innerHTML = p.stack.map((s) => `<span>${s}</span>`).join('');

  const actions = [];
  if (p.liveUrl) actions.push(`<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-ui btn-lime-ui">${p.liveLabel || 'LIVE APP'} ↗</a>`);
  if (p.githubUrl) actions.push(`<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-ui btn-outline-ui">GITHUB ↗</a>`);
  if (p.kaggleUrl) actions.push(`<a href="${p.kaggleUrl}" target="_blank" rel="noopener noreferrer" class="btn-ui btn-outline-ui">KAGGLE ↗</a>`);
  document.getElementById('modalActions').innerHTML = actions.join('');

  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
}

function closeAnyModal(overlay) {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
}

document.getElementById('modalCloseBtn').addEventListener('click', () => closeAnyModal(projectModal));
document.getElementById('openPitchModalBtn').addEventListener('click', () => { pitchModal.classList.add('open'); pitchModal.setAttribute('aria-hidden', 'false'); });
document.getElementById('pitchCloseBtn').addEventListener('click', () => closeAnyModal(pitchModal));
document.getElementById('copyPitchBtn').addEventListener('click', (e) => {
  navigator.clipboard?.writeText('Anna Balatska — Data Scientist & AI Product Manager at StrataScratch, Founder of MintQuery, Kaggle Notebooks Grandmaster (#29 globally). github.com/AnnaAnastasy');
  e.target.textContent = 'COPIED ✓';
  setTimeout(() => { e.target.textContent = 'COPY PITCH'; }, 2000);
});

document.getElementById('openContactModalBtn').addEventListener('click', () => { contactModal.classList.add('open'); contactModal.setAttribute('aria-hidden', 'false'); });
document.getElementById('contactCloseBtn').addEventListener('click', () => closeAnyModal(contactModal));

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formFeedback').textContent = 'Message queued! Connect on LinkedIn for fastest response.';
  e.target.reset();
});
document.getElementById('footerContactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('fFeedback').textContent = 'Message sent! Connect directly on LinkedIn for immediate follow-up.';
  e.target.reset();
});

[projectModal, pitchModal, contactModal].forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) closeAnyModal(m); }));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') [projectModal, pitchModal, contactModal].forEach(closeAnyModal); });

/* =========================================
   6. AI ROBOT AGENT CHATBOT
========================================= */
const chatbotPanel = document.getElementById('chatbotPanel');
const agentTooltip = document.getElementById('agentTooltip');
const tooltipDismiss = document.getElementById('tooltipDismiss');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');

if (tooltipDismiss && agentTooltip) {
  tooltipDismiss.addEventListener('click', (e) => { e.stopPropagation(); agentTooltip.classList.add('hidden'); });
}

function toggleChat(forceOpen) {
  const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !chatbotPanel.classList.contains('open');
  chatbotPanel.classList.toggle('open', willOpen);
  chatbotPanel.setAttribute('aria-hidden', String(!willOpen));
  if (willOpen && agentTooltip) agentTooltip.classList.add('hidden');
  if (willOpen) setTimeout(() => chatInput.focus(), 180);
}

document.getElementById('chatbotToggle').addEventListener('click', () => toggleChat());
document.getElementById('chatbotClose').addEventListener('click', () => toggleChat(false));

function getBotReply(query) {
  const q = query.toLowerCase();
  if (q.includes('hire') || q.includes('why') || q.includes('pitch')) return 'Anna combines <strong>Kaggle Notebooks Grandmaster (#29 globally)</strong> rigor with <strong>AI Product Management at StrataScratch</strong> and founder execution at <strong>MintQuery</strong>.';
  if (q.includes('mintquery') || q.includes('sql')) return '<strong>MintQuery</strong> (mintquery.app) is Anna’s interactive SQL learning platform for mastering JOINs, GROUP BY, HAVING, and NULL edge cases.';
  if (q.includes('kaggle') || q.includes('rank')) return 'Anna is the <strong>1st woman from Ukraine</strong> to become a <strong>Kaggle Notebooks Grandmaster</strong>, peaking at <strong>#29 worldwide</strong>!';
  if (q.includes('project') || q.includes('ml')) return 'Top repos include <strong>Credit Card Fraud (0.994 ROC-AUC)</strong>, <strong>Brazil E-Commerce NLP</strong>, <strong>MNIST CNN (99.51%)</strong>, and <strong>7-Class Mental Health NLP</strong>.';
  return 'Anna specializes in <strong>PyTorch, XGBoost, NLP, SQL, and AI Product Strategy</strong>. Click any project card to inspect details!';
}

function handleUserQuery(text) {
  if (!text.trim()) return;
  const u = document.createElement('div');
  u.className = 'chat-msg user';
  u.textContent = text;
  chatMessages.appendChild(u);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  setTimeout(() => {
    const b = document.createElement('div');
    b.className = 'chat-msg bot';
    b.innerHTML = getBotReply(text);
    chatMessages.appendChild(b);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 300);
}

document.getElementById('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const val = chatInput.value;
  chatInput.value = '';
  handleUserQuery(val);
});

document.querySelectorAll('#chatQuickChips button').forEach((chip) => chip.addEventListener('click', () => handleUserQuery(chip.dataset.q)));

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
mobileMenuBtn.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => mobileDrawer.classList.remove('open')));

renderProjects();
