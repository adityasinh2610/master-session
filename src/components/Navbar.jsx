import { useState, useEffect } from 'react';
import { LuMenu, LuX, LuArrowUpRight, LuCompass } from 'react-icons/lu';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'features', label: 'Process' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 120;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#hero"
          className="navbar__brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
        >
          <span className="navbar__logo-mark">
            <LuCompass aria-hidden="true" />
          </span>
          <span className="navbar__brand-text">
            <strong>ARCO</strong>
            <small>DOC. A-00 // STUDIO</small>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary Navigation">
          <ul className="navbar__list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`navbar__link ${activeId === link.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a
            href="#contact"
            className="btn btn--primary navbar__cta"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
          >
            Request Quote <LuArrowUpRight aria-hidden="true" />
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar__drawer ${mobileOpen ? 'is-open' : ''}`}>
        <div className="navbar__drawer-meta">
          <span>ARCO ARCHITECTURE &amp; INTERIORS</span>
          <span>SHEET INDEX // 01–07</span>
        </div>
        <ul className="navbar__drawer-list">
          {NAV_LINKS.map((link, index) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar__drawer-link ${activeId === link.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
              >
                <span className="navbar__drawer-num">0{index + 1}</span>
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="btn btn--primary navbar__drawer-cta"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('contact');
          }}
        >
          Book Site Visit <LuArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
