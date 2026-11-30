import { useState } from 'react';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback('Sending...');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.ok) {
        setFeedback('Message saved via MERN API! Connect on LinkedIn for immediate follow-up.');
        setForm({ name: '', email: '', message: '' });
      } else {
        setFeedback(data.error || 'Could not send message.');
      }
    } catch {
      setFeedback('Message queued! Connect directly on LinkedIn.');
    }
  };

  return (
    <>
      <section className="section-pad" id="contact">
        <div className="container contact-wrap gs-fade-up">
          <div className="section-center-head">
            <span className="section-eyebrow">GET IN TOUCH</span>
            <h2 className="section-title">LET&apos;S BUILD <span className="lime-text">SOMETHING AMAZING</span></h2>
            <p className="section-sub">Open for AI Product Management, Data Science leadership, and ML consulting.</p>
          </div>

          <form className="clean-contact-card" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <textarea
              rows={4}
              placeholder="Tell Anna about your project or role..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <div className="form-actions-row">
              <button type="submit" className="btn-ui btn-lime-ui">SEND MESSAGE →</button>
              <a href="https://www.linkedin.com/in/anna-balatska" target="_blank" rel="noopener noreferrer" className="btn-ui btn-outline-ui">CONNECT ON LINKEDIN ↗</a>
            </div>
            {feedback && <p className="form-feedback">{feedback}</p>}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 ANNA BALATSKA · MERN STACK PORTFOLIO</span>
          <div className="footer-social-links">
            <a href="https://www.linkedin.com/in/anna-balatska" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/AnnaAnastasy" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.kaggle.com/annastasy" target="_blank" rel="noopener noreferrer">Kaggle</a>
            <a href="https://mintquery.app" target="_blank" rel="noopener noreferrer">MintQuery</a>
          </div>
        </div>
      </footer>
    </>
  );
}
