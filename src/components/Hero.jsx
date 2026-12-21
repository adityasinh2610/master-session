import { LuArrowRight, LuCalendar, LuRuler, LuLayers } from 'react-icons/lu';
import './Hero.css';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero blueprint-grid">
      <div className="hero__backdrop">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85"
          alt="Minimalist concrete and timber architectural residence"
          className="hero__bg-img"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__badge">REV 04 // 2026</span>
            <span className="hero__coords">40.7128° N, 74.0060° W — DESIGN &amp; BUILD</span>
          </div>

          <h1 className="hero__title">
            Architecture drawn with precision, built for quiet permanence.
          </h1>

          <p className="hero__description">
            Arco is an architectural &amp; interior design practice crafting residential
            sanctuaries, adaptive commercial spaces, and bespoke millwork—delivered from
            initial feasibility study to site handover.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToSection('portfolio')}
            >
              Explore Drawing Index <LuArrowRight aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn--outline-light"
              onClick={() => scrollToSection('contact')}
            >
              <LuCalendar aria-hidden="true" /> Book Site Visit
            </button>
          </div>

          <div className="hero__highlights">
            <div className="hero__highlight-item">
              <LuRuler aria-hidden="true" />
              <span>Full RIBA / AIA Stage Documentation</span>
            </div>
            <div className="hero__highlight-item">
              <LuLayers aria-hidden="true" />
              <span>Fixed-Scope Transparency &amp; Site Supervision</span>
            </div>
          </div>
        </div>

        {/* Signature Arco Drawing Title Block */}
        <aside className="title-block" aria-label="Architectural Drawing Title Block">
          <div className="title-block__header">
            <span className="title-block__stamp">ISSUED FOR CONSTRUCTION</span>
            <span className="title-block__sheet">A-101</span>
          </div>

          <div className="title-block__grid">
            <div className="title-block__cell">
              <span className="title-block__label">PROJECT</span>
              <span className="title-block__value">Courtyard Limestone Villa</span>
            </div>
            <div className="title-block__cell">
              <span className="title-block__label">SCALE</span>
              <span className="title-block__value">1 : 50 @ A1</span>
            </div>
            <div className="title-block__cell">
              <span className="title-block__label">PRINCIPAL</span>
              <span className="title-block__value">M. Vance, AIA</span>
            </div>
            <div className="title-block__cell">
              <span className="title-block__label">LICENSE NO.</span>
              <span className="title-block__value">ARC-048291</span>
            </div>
          </div>

          <div className="title-block__footer">
            <span>DATE: Q4 2026</span>
            <span>CHK: H. LIN</span>
            <span className="title-block__status">● ACTIVE STUDIO</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
