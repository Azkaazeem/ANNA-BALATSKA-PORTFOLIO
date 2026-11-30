export default function About() {
  return (
    <section className="section-pad section-alt" id="about">
      <div className="container about-grid">
        <div className="about-photo-wrap gs-fade-up">
          <div className="corner-frame">
            <img src="/assets/images/anna-linkedin.jpg" alt="Anna Balatska Headshot" />
            <div className="corner-tag">kaggle.com/annastasy</div>
          </div>
        </div>

        <div className="about-content gs-fade-up">
          <span className="section-eyebrow">WHO I AM</span>
          <h2 className="section-title">ABOUT <span className="lime-text">ME</span></h2>
          <p className="section-copy">
            I bridge rigorous machine learning research with practical AI product execution — turning complex datasets into high-precision models, NLP pipelines, and intuitive user products.
          </p>

          <div className="info-mini-grid">
            <div><span className="lime-text">●</span> Role: <strong>AI PM &amp; Data Scientist</strong></div>
            <div><span className="lime-text">●</span> Company: <strong>StrataScratch</strong></div>
            <div><span className="lime-text">●</span> Founder: <strong>MintQuery.app</strong></div>
            <div><span className="lime-text">●</span> Origin: <strong>Ukraine · Remote Ready</strong></div>
          </div>

          <div className="about-stats-row gs-stagger-group">
            <div className="stat-box">
              <span className="stat-val gs-count" data-target="29" data-prefix="#" data-decimals="0">#29</span>
              <span className="stat-lbl">KAGGLE GLOBAL</span>
            </div>
            <div className="stat-box">
              <span className="stat-val gs-count" data-target="28" data-suffix="+" data-decimals="0">28+</span>
              <span className="stat-lbl">GITHUB REPOS</span>
            </div>
            <div className="stat-box">
              <span className="stat-val gs-count" data-target="99.5" data-suffix="%" data-decimals="1">99.5%</span>
              <span className="stat-lbl">CNN ACCURACY</span>
            </div>
          </div>

          <div className="about-btns">
            <a href="https://www.linkedin.com/in/anna-balatska" target="_blank" rel="noopener noreferrer" className="btn-ui btn-lime-ui">LINKEDIN ↗</a>
            <a href="https://github.com/AnnaAnastasy" target="_blank" rel="noopener noreferrer" className="btn-ui btn-outline-ui">GITHUB ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
