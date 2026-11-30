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

export function Skills() {
  const renderBars = (items) =>
    items.map((s) => (
      <div key={s.name}>
        <div className="skill-row-head">
          <span>{s.name}</span>
          <span className="lime-text">{s.pct}%</span>
        </div>
        <div className="skill-track">
          <div className="skill-fill" style={{ width: `${s.pct}%` }} />
        </div>
      </div>
    ));

  return (
    <section className="section-pad" id="skills">
      <div className="container">
        <div className="section-center-head gs-fade-up">
          <span className="section-eyebrow">EXPERTISE</span>
          <h2 className="section-title">MY <span className="lime-text">SKILLS</span></h2>
          <p className="section-sub">Core machine learning, deep learning, and AI product capabilities.</p>
        </div>

        <div className="skills-two-col gs-fade-up">
          <div className="skill-panel">
            <div className="skill-watermark">ML &amp; AI</div>
            <div className="skill-bars">{renderBars(SKILLS_LEFT)}</div>
          </div>
          <div className="skill-panel">
            <div className="skill-watermark">DATA &amp; PM</div>
            <div className="skill-bars">{renderBars(SKILLS_RIGHT)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section-pad section-alt" id="services">
      <div className="container">
        <div className="section-center-head gs-fade-up">
          <span className="section-eyebrow">WHAT I OFFER</span>
          <h2 className="section-title">MY <span className="lime-text">SERVICES</span></h2>
          <p className="section-sub">End-to-end ML engineering and AI product delivery.</p>
        </div>

        <div className="services-grid gs-stagger-group">
          {SERVICES.map((s) => (
            <div className="service-card" key={s.icon}>
              <div className="svc-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function History() {
  return (
    <section className="section-pad section-alt" id="history">
      <div className="container">
        <div className="section-center-head gs-fade-up">
          <span className="section-eyebrow">CREDENTIALS</span>
          <h2 className="section-title">EXPERIENCE &amp; <span className="lime-text">HISTORY</span></h2>
        </div>

        <div className="history-grid gs-fade-up">
          <div className="history-col">
            <h3 className="history-col-title">EXPERIENCE</h3>
            <div className="timeline-list">
              <div className="timeline-card">
                <span className="tl-badge">CURRENT</span>
                <h4>Data Scientist &amp; AI Product Manager</h4>
                <p className="tl-org">StrataScratch</p>
                <p className="tl-desc">Leading AI product strategy and data science interview &amp; learning workflows.</p>
              </div>
              <div className="timeline-card">
                <span className="tl-badge">FOUNDER</span>
                <h4>Founder &amp; Product Builder</h4>
                <p className="tl-org">MintQuery (mintquery.app)</p>
                <p className="tl-desc">Built an interactive browser-based SQL learning platform from 0 to 1.</p>
              </div>
            </div>
          </div>

          <div className="history-col">
            <h3 className="history-col-title">MILESTONES</h3>
            <div className="timeline-list">
              <div className="timeline-card">
                <span className="tl-badge">RANK #29 GLOBAL</span>
                <h4>Kaggle Notebooks Grandmaster</h4>
                <p className="tl-org">Kaggle · 1st Woman from Ukraine</p>
                <p className="tl-desc">Recognized globally for high-impact EDA, NLP, and ensemble ML notebooks.</p>
              </div>
              <div className="timeline-card">
                <span className="tl-badge">OPEN SOURCE</span>
                <h4>28+ ML &amp; Deep Learning Repositories</h4>
                <p className="tl-org">GitHub (@AnnaAnastasy)</p>
                <p className="tl-desc">Published MNIST CNN (99.51%), Fraud Detection, and Healthcare ML pipelines.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
