import { useState } from 'react';

export default function Navbar({ onNavigate, onOpenPitch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header" id="top">
      <div className="container nav-inner">
        <a href="#top" className="brand-logo" onClick={(e) => handleNav(e, '#top')}>
          ANNA<span className="lime-text">BALATSKA</span>.
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#about" onClick={(e) => handleNav(e, '#about')}>About</a>
          <a href="#skills" onClick={(e) => handleNav(e, '#skills')}>Skills</a>
          <a href="#services" onClick={(e) => handleNav(e, '#services')}>Services</a>
          <a href="#work" onClick={(e) => handleNav(e, '#work')}>Portfolio</a>
          <a href="#history" onClick={(e) => handleNav(e, '#history')}>History</a>
          <a href="#contact" onClick={(e) => handleNav(e, '#contact')}>Contact</a>
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn-ui btn-outline-ui" onClick={onOpenPitch}>
            Pitch Deck
          </button>
          <button
            type="button"
            className="menu-circle-btn"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <a href="#about" onClick={(e) => handleNav(e, '#about')}>About</a>
        <a href="#skills" onClick={(e) => handleNav(e, '#skills')}>Skills</a>
        <a href="#services" onClick={(e) => handleNav(e, '#services')}>Services</a>
        <a href="#work" onClick={(e) => handleNav(e, '#work')}>Portfolio</a>
        <a href="#history" onClick={(e) => handleNav(e, '#history')}>History</a>
        <a href="#contact" onClick={(e) => handleNav(e, '#contact')}>Contact</a>
      </div>
    </header>
  );
}
