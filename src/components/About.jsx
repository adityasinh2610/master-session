import { LuAward, LuBuilding2, LuShieldCheck, LuCheck } from 'react-icons/lu';
import './About.css';

const STUDIO_METRICS = [
  { value: '18+', label: 'Years in Practice', code: 'EST. 2008' },
  { value: '142', label: 'Completed Works', code: 'BUILT' },
  { value: '98%', label: 'On-Schedule Handover', code: 'QA RECORD' },
  { value: '14', label: 'Design Awards', code: 'AIA / RIBA' },
];

const PRINCIPLES = [
  'Registered Practice License #ARC-048291 (NY / NJ / CT)',
  'Full $5M Professional Liability & Site Coverage',
  'Single-Point Coordination: Architecture, Interiors & Millwork',
  'Transparent Weekly Site Logs & Revision Control',
];

export default function About() {
  return (
    <section id="about" className="section section--paper">
      <div className="container">
        <div className="section-header">
          <div className="section-header__main">
            <span className="sheet-tag">01 // STUDIO PROFILE</span>
            <h2 className="section-title">
              Disciplined spatial planning grounded in material honesty.
            </h2>
            <p className="section-subtitle">
              Founded in 2008 by Principal Architect Marcus Vance and Interior Director
              Helena Lin, Arco bridges architectural rigor with tactile interior craft.
            </p>
          </div>
          <div className="section-meta">
            <div>DWG REF: ARC-STD-01</div>
            <div>ACCREDITED PRACTICE</div>
          </div>
        </div>

        <div className="about__grid">
          <div className="about__media">
            <div className="about__image-frame">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
                alt="Arco studio interior architecture with natural stone and oak"
                className="about__img"
              />
              <div className="about__dimension-bar">
                <span>ELEVATION A-A</span>
                <span className="about__dimension-line" />
                <span>3,400 MM CEILING</span>
              </div>
            </div>

            <div className="about__founder-card">
              <div className="about__founder-badge">
                <LuAward aria-hidden="true" />
              </div>
              <div>
                <strong>Marcus Vance, AIA &amp; Helena Lin, NCIDQ</strong>
                <p>Founding Principals — 18+ years combined residential &amp; civic leadership</p>
              </div>
            </div>
          </div>

          <div className="about__content">
            <h3 className="about__subheading">
              Every line on paper corresponds to a real tolerance on site.
            </h3>
            <p className="about__text">
              Rather than treating architecture and interior design as separate handoffs,
              our studio produces a unified drawing set—integrating structural grids,
              natural daylight studies, MEP routing, and custom joinery from day one.
            </p>
            <p className="about__text">
              Clients receive clear revision tables, itemized material schedules, and
              fixed-milestone site supervision so budgets and timelines remain predictable
              throughout construction.
            </p>

            <ul className="about__checklist">
              {PRINCIPLES.map((item) => (
                <li key={item} className="about__check-item">
                  <span className="about__check-icon">
                    <LuCheck aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="about__credentials">
              <div className="about__cred">
                <LuBuilding2 aria-hidden="true" />
                <span>AIA Member Firm</span>
              </div>
              <div className="about__cred">
                <LuShieldCheck aria-hidden="true" />
                <span>LEED AP Accredited</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about__metrics">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="about__metric-card">
              <span className="about__metric-code">{metric.code}</span>
              <strong className="about__metric-value">{metric.value}</strong>
              <span className="about__metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
