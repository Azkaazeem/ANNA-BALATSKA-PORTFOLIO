import { useEffect, useRef, useState } from 'react';

export default function AiRobotWidget() {
  const [open, setOpen] = useState(false);
  const [tipVisible, setTipVisible] = useState(true);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      html: 'Hi! I’m Anna’s AI Agent. Ask me about her <strong>Kaggle Grandmaster (#29)</strong> work, <strong>MintQuery</strong>, or ML repos!'
    }
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  const sendQuery = async (text) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { sender: 'user', text }]);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: text })
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { sender: 'bot', html: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', html: 'Anna specializes in <strong>PyTorch, XGBoost, NLP, SQL, and AI Product Strategy</strong>.' }
      ]);
    }
  };

  return (
    <div className="chatbot-widget">
      {tipVisible && !open && (
        <div className="agent-tooltip">
          <span>Click here to ask anything about Anna, her ML models or projects.</span>
          <button type="button" className="tooltip-dismiss" aria-label="Dismiss tip" onClick={() => setTipVisible(false)}>✕</button>
        </div>
      )}

      <button
        type="button"
        className="chatbot-robo-btn"
        aria-label="Open Anna AI Robot"
        onClick={() => {
          setOpen((prev) => !prev);
          setTipVisible(false);
        }}
      >
        <span className="robo-ring" />
        <svg className="robo-svg" width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <line x1="18" y1="3" x2="18" y2="8" stroke="#C4FF00" strokeWidth="2" strokeLinecap="round" />
          <circle cx="18" cy="3" r="2" fill="#C4FF00" />
          <rect x="7" y="9" width="22" height="17" rx="6" fill="#14141B" stroke="#C4FF00" strokeWidth="2" />
          <rect x="10.5" y="13.5" width="15" height="7" rx="3.5" fill="#060609" />
          <circle cx="14.5" cy="17" r="2" fill="#C4FF00" />
          <circle cx="21.5" cy="17" r="2" fill="#C4FF00" />
          <path d="M13 29H23" stroke="#C4FF00" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="robo-badge">AI AGENT</span>
      </button>

      <div className={`chatbot-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="chat-header">
          <div className="chat-avatar-wrap">
            <img src="/assets/images/anna-linkedin.jpg" alt="Anna AI" />
            <span className="chat-online" />
          </div>
          <div>
            <div className="chat-title">ANNA&apos;S AI AGENT</div>
            <div className="chat-sub">Ask about Kaggle, MintQuery &amp; ML</div>
          </div>
          <button type="button" className="chat-close" aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
        </div>

        <div className="chat-messages" ref={listRef}>
          {messages.map((m, i) =>
            m.sender === 'user' ? (
              <div key={i} className="chat-msg user">{m.text}</div>
            ) : (
              <div key={i} className="chat-msg bot" dangerouslySetInnerHTML={{ __html: m.html }} />
            )
          )}
        </div>

        <div className="chat-quick-chips">
          {['Why hire Anna?', 'Top ML Projects', 'MintQuery', 'Kaggle Rank'].map((q) => (
            <button key={q} type="button" onClick={() => sendQuery(q)}>{q}</button>
          ))}
        </div>

        <form
          className="chat-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            const val = input;
            setInput('');
            sendQuery(val);
          }}
        >
          <input type="text" placeholder="Ask anything about Anna..." value={input} onChange={(e) => setInput(e.target.value)} />
          <button type="submit" aria-label="Send">→</button>
        </form>
      </div>
    </div>
  );
}
