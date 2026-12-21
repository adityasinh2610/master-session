import { useState } from 'react';
import { LuCompass, LuArrowUp, LuSend } from 'react-icons/lu';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer section--dark">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark">
                <LuCompass aria-hidden="true" />
              </span>
              <div>
                <strong>ARCO</strong>
                <small>ARCHITECTURE &amp; INTERIORS</small>
              </div>
            </div>
            <p className="footer__desc">
              Registered architectural and interior design studio producing precision
              drawing sets and enduring residential &amp; commercial spaces.
            </p>
            <div className="footer__license">
              <span>LIC. #ARC-048291</span>
              <span>AIA / NCIDQ</span>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Drawing Index</h4>
            <ul className="footer__links">
              <li><a href="#hero">00 — Home</a></li>
              <li><a href="#about">01 — Studio Profile</a></li>
              <li><a href="#services">02 — Scope &amp; Fees</a></li>
              <li><a href="#portfolio">03 — Built Works</a></li>
              <li><a href="#features">04 — Case Study &amp; FAQ</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Services</h4>
            <ul className="footer__links">
              <li><a href="#services">Architectural Design</a></li>
              <li><a href="#services">Interior Architecture</a></li>
              <li><a href="#services">Turnkey Renovation</a></li>
              <li><a href="#services">Bespoke Millwork</a></li>
              <li><a href="#services">Feasibility &amp; Permitting</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Studio Dispatch</h4>
            <p className="footer__newsletter-text">
              Quarterly notes on completed works, material research, and zoning updates.
            </p>

            {subscribed ? (
              <p className="footer__subscribed">
                Subscribed. Quarterly studio notes will arrive in your inbox.
              </p>
            ) : (
              <form className="footer__form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  aria-label="Email address for studio newsletter"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" aria-label="Subscribe">
                  <LuSend aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {CURRENT_YEAR} Arco Architecture &amp; Interiors PLLC. All rights reserved.</p>
          <button
            type="button"
            className="footer__top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            Top of Sheet <LuArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
