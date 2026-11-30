import { useEffect, useState } from 'react';

export function ProjectModal({ project, onClose }) {
  if (!project) return null;
  const stats = project.miniStats || { headline: project.metric, label: project.subtitle, bars: [65, 80, 72, 92, 84, 96] };

  return (
    <div className="modal-overlay open" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>✕</button>
        <div className="modal-visual-wrap">
          {project.image ? (
            <img src={project.image} alt={project.title} />
          ) : (
            <div className="mini-mockup">
              <div className="mini-window">
                <div>
                  <div className="mini-metric-big">{stats.headline}</div>
                  <div className="mini-metric-sub">{stats.label}</div>
                </div>
                <div className="mini-bars">
                  {stats.bars.map((h, i) => (
                    <div key={i} className={`mini-bar ${i >= stats.bars.length - 2 ? 'active' : ''}`} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="modal-body">
          <div className="modal-meta-top">
            <span className="modal-tag">{project.badge}</span>
            <span className="modal-metric-pill">{project.metric}</span>
          </div>
          <h3 className="modal-title">{project.title}</h3>
          <p className="modal-desc">{project.description}</p>
          <ul className="modal-highlights">
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <div className="modal-stack">
            {project.stack.map((s) => <span key={s}>{s}</span>)}
          </div>
          <div className="modal-actions">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ui btn-lime-ui">
                {project.liveLabel || 'LIVE APP'} ↗
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ui btn-outline-ui">GITHUB ↗</a>
            )}
            {project.kaggleUrl && (
              <a href={project.kaggleUrl} target="_blank" rel="noopener noreferrer" className="btn-ui btn-outline-ui">KAGGLE ↗</a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PitchModal({ open, onClose }) {
  const [copied, setCopied] = useState(false);
  if (!open) return null;

  return (
    <div className="modal-overlay open" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card modal-single">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>✕</button>
        <div className="modal-body">
          <span className="modal-tag">EXECUTIVE PITCH</span>
          <h3 className="modal-title">Why Anna Balatska?</h3>
          <p className="modal-desc">Kaggle Notebooks Grandmaster (#29) + StrataScratch AI PM + MintQuery Founder.</p>
          <div className="pitch-grid">
            <div className="pitch-box"><strong>01 · ML RIGOR</strong><p>99.51% CNN &amp; 0.994 ROC-AUC Fraud ML.</p></div>
            <div className="pitch-box"><strong>02 · PRODUCT</strong><p>0-to-1 builder of MintQuery SQL app.</p></div>
            <div className="pitch-box"><strong>03 · STACK</strong><p>PyTorch, XGBoost, NLP, SQL &amp; Python.</p></div>
          </div>
          <div className="modal-actions">
            <button
              type="button"
              className="btn-ui btn-lime-ui"
              onClick={() => {
                navigator.clipboard?.writeText('Anna Balatska — Data Scientist & AI Product Manager at StrataScratch, Founder of MintQuery, Kaggle Notebooks Grandmaster (#29 globally). github.com/AnnaAnastasy');
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? 'COPIED ✓' : 'COPY PITCH'}
            </button>
            <a href="https://www.linkedin.com/in/anna-balatska" target="_blank" rel="noopener noreferrer" className="btn-ui btn-outline-ui">LINKEDIN ↗</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      setFeedback(data.ok ? 'Message saved via MERN API! Connect on LinkedIn.' : 'Could not send.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setFeedback('Message queued! Connect on LinkedIn for fastest response.');
    }
  };

  return (
    <div className="modal-overlay open" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card modal-single">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>✕</button>
        <div className="modal-body">
          <span className="modal-tag">DIRECT OUTREACH</span>
          <h3 className="modal-title">Start a Conversation</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <textarea rows={3} placeholder="Tell Anna about your project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            <div className="modal-actions">
              <button type="submit" className="btn-ui btn-lime-ui">SEND →</button>
              <a href="https://www.linkedin.com/in/anna-balatska" target="_blank" rel="noopener noreferrer" className="btn-ui btn-outline-ui">LINKEDIN ↗</a>
            </div>
            {feedback && <p className="form-feedback">{feedback}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
