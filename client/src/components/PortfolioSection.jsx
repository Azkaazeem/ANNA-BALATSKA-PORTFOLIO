import { useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

function MiniMockup({ project }) {
  const stats = project.miniStats || { headline: project.metric, label: project.subtitle, bars: [65, 80, 72, 92, 84, 96] };
  return (
    <div className="mini-mockup">
      <div className="mini-window">
        <div>
          <div className="mini-metric-big">{stats.headline}</div>
          <div className="mini-metric-sub">{stats.label}</div>
        </div>
        <div className="mini-bars">
          {stats.bars.map((h, i) => (
            <div
              key={i}
              className={`mini-bar ${i >= stats.bars.length - 2 ? 'active' : ''}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PortfolioSection({ projects, onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (!projects.length || !swiperRef.current) return;
    const swiper = new Swiper(swiperRef.current, {
      modules: [Autoplay, Pagination],
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      speed: 650,
      autoplay: { delay: 5000, disableOnInteraction: true },
      pagination: { el: '.swiper-pagination', clickable: true }
    });
    return () => swiper.destroy(true, true);
  }, [projects]);

  const filtered =
    activeFilter !== 'all'
      ? projects.filter((p) => p.category === activeFilter)
      : showAll
      ? projects
      : projects.filter((p) => p.featured);

  const filters = [
    { key: 'all', label: 'Featured' },
    { key: 'product', label: 'AI & Products' },
    { key: 'nlp', label: 'NLP & Vision' },
    { key: 'ml', label: 'Predictive ML' },
    { key: 'analytics', label: 'Clustering' }
  ];

  return (
    <section className="section-pad" id="work">
      <div className="container">
        <div className="section-center-head gs-fade-up">
          <span className="section-eyebrow">SELECTED WORK</span>
          <h2 className="section-title">MY <span className="lime-text">PORTFOLIO</span></h2>
          <p className="section-sub">Real open-source ML pipelines, Kaggle Notebooks, and MintQuery.</p>
        </div>

        <div className="swiper flagship-swiper gs-fade-up" ref={swiperRef}>
          <div className="swiper-wrapper">
            {projects.slice(0, 3).map((p) => (
              <div className="swiper-slide" key={p.id}>
                <div className="flagship-slide">
                  <div className="slide-media">
                    <img src={p.image} alt={p.title} />
                  </div>
                  <div className="slide-content">
                    <span className="slide-eyebrow">{p.badge} · {p.metric}</span>
                    <h3 className="slide-title">{p.title}</h3>
                    <p className="slide-desc">{p.description}</p>
                    <div className="slide-metrics">
                      {p.stack.map((s) => (
                        <span className="slide-metric-chip" key={s}>{s}</span>
                      ))}
                    </div>
                    <div>
                      <button type="button" className="btn-ui btn-lime-ui" onClick={() => onSelectProject(p)}>
                        INSPECT CASE STUDY →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="swiper-pagination" />
        </div>

        <div className="portfolio-toolbar gs-fade-up">
          <div className="filter-bar" role="tablist">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`filter-pill ${activeFilter === f.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-ui btn-outline-ui"
            onClick={() => {
              if (activeFilter !== 'all') {
                setActiveFilter('all');
                setShowAll(true);
              } else {
                setShowAll((prev) => !prev);
              }
            }}
          >
            <span>{activeFilter !== 'all' ? 'Show All (9) →' : showAll ? 'Show Featured (3) →' : `View All (${projects.length}) →`}</span>
          </button>
        </div>

        <div className="projects-grid">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="project-card"
              tabIndex={0}
              role="button"
              onClick={() => onSelectProject(p)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(p);
                }
              }}
            >
              <div className="project-thumb">
                <span className="project-badge">{p.badge}</span>
                {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : <MiniMockup project={p} />}
              </div>
              <div className="project-card-footer">
                <div>
                  <h3 className="project-card-title">{p.title}</h3>
                  <p className="project-card-sub">{p.subtitle}</p>
                </div>
                <span className="card-arrow-btn" aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
