export default function Hero({ onNavigate, onOpenContact }) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-left">
          <div className="hero-eyebrow gs-hero">
            <span className="eyebrow-line" />
            <span>HELLO, I&apos;M</span>
          </div>

          <h1 className="hero-title gs-hero">
            ANNA<br />
            <span className="lime-text">BALATSKA</span>
          </h1>

          <p className="hero-desc gs-hero">
            Data Scientist &amp; AI Product Manager at <strong>StrataScratch</strong>, Founder of <strong>MintQuery</strong>, and 1st female <strong>Kaggle Notebooks Grandmaster</strong> from Ukraine (#29 globally).
          </p>

          <div className="hero-ctas gs-hero">
            <a
              href="#work"
              className="btn-ui btn-lime-ui"
              onClick={(e) => { e.preventDefault(); onNavigate('#work'); }}
            >
              MY PORTFOLIO
            </a>
            <button type="button" className="btn-ui btn-outline-ui" onClick={onOpenContact}>
              HIRE / PITCH
            </button>
          </div>
        </div>

        <div className="hero-right gs-hero-visual">
          <div className="hero-portrait-stage" id="heroParallax">
            <div className="hero-lime-aura" aria-hidden="true" />
            <div className="hero-circle-img">
              <img src="/assets/images/anna-linkedin.jpg" alt="Anna Balatska" />
            </div>

            <div className="float-badge b-1"><span>PY</span><small>Python</small></div>
            <div className="float-badge b-2"><span>PT</span><small>PyTorch</small></div>
            <div className="float-badge b-3"><span>XG</span><small>XGBoost</small></div>
            <div className="float-badge b-4"><span>SQL</span><small>MintQuery</small></div>
            <div className="float-badge b-5"><span>NLP</span><small>Text AI</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}
