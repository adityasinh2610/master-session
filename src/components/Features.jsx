import { useState } from 'react';
import { LuChevronDown, LuCircleAlert, LuCircleCheck } from 'react-icons/lu';
import './Features.css';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Visit & Brief',
    duration: 'Week 01–02',
    desc: 'Laser measurement survey, solar orientation check, zoning review, and target budget alignment.',
  },
  {
    step: '02',
    title: 'Concept & Massing',
    duration: 'Week 03–05',
    desc: '3D spatial studies, circulation diagrams, and preliminary stone/timber material boards.',
  },
  {
    step: '03',
    title: 'Technical Drawing Set',
    duration: 'Week 06–10',
    desc: 'Full architectural, structural, MEP, and 1:10 millwork sheets issued for bidding and permits.',
  },
  {
    step: '04',
    title: 'Tender & Site Build',
    duration: 'Month 03–07',
    desc: 'Weekly site inspections, RFI sign-offs, shop-drawing checks, and milestone quality audits.',
  },
  {
    step: '05',
    title: 'Handover & As-Built',
    duration: 'Final Week',
    desc: 'Snagging resolution, maintenance manuals, warranty binders, and updated as-built CAD records.',
  },
];

const REVISIONS = [
  { rev: 'R01', date: '12 JAN 2026', note: 'Issued for Zoning & Feasibility Review', by: 'M. Vance' },
  { rev: 'R02', date: '04 FEB 2026', note: 'Adjusted Acoustic Baffle Grid & Glazing Mullions', by: 'H. Lin' },
  { rev: 'R03', date: '22 FEB 2026', note: 'Issued for Construction — Structural Sign-Off', by: 'D. Koster' },
];

const FAQS = [
  {
    q: 'Do you handle both architectural permitting and interior design?',
    a: 'Yes. Every Arco commission runs from a unified drawing set so structural walls, concealed lighting, HVAC diffusers, and custom millwork are coordinated before construction begins.',
  },
  {
    q: 'How are studio fees structured?',
    a: 'Fees are tied to clear drawing milestones (Concept, Permit Set, Construction Docs, and Site Supervision) with fixed scope boundaries—no percentage surprises on client-selected finishes.',
  },
  {
    q: 'Can we book a pre-purchase feasibility walk-through?',
    a: 'Yes. Our Feasibility & Permitting package provides a 48-hour site report covering load-bearing walls, ceiling heights, landmark constraints, and realistic renovation budgets.',
  },
  {
    q: 'Do you work with our preferred general contractor?',
    a: 'We collaborate seamlessly with client-appointed contractors or introduce vetted design-build partners from our long-standing regional roster.',
  },
];

export default function Features() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="features" className="section section--paper">
      <div className="container">
        <div className="section-header">
          <div className="section-header__main">
            <span className="sheet-tag">04 // CASE STUDY &amp; WORKFLOW</span>
            <h2 className="section-title">
              Built like a drawing set—documented at every revision.
            </h2>
            <p className="section-subtitle">
              Our 5-stage workflow eliminates site guesswork with tracked revisions,
              red-line correction notes, and clear milestone accountability.
            </p>
          </div>
          <div className="section-meta">
            <div>SHEET: CASE-A301</div>
            <div>ISO 19650 COMPLIANT</div>
          </div>
        </div>

        {/* Case Study Drawing Sheet */}
        <div className="case-sheet">
          <div className="case-sheet__bar">
            <span>DRAWING SHEET: CASE STUDY // MERCER STREET ATELIER</span>
            <span>SCALE 1:25 — REV 03</span>
          </div>

          <div className="case-sheet__body">
            <div className="case-sheet__visual">
              <img
                src="https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1000&q=85"
                alt="Technical interior architectural detail with oak and stone"
              />
              <div className="case-sheet__correction">
                <LuCircleAlert aria-hidden="true" />
                <div>
                  <strong>RED-LINE CORRECTION NOTE // REF 03-B</strong>
                  <p>
                    Recess linear LED channel 18 mm into limestone reveal; align shadow
                    gap with oak transom datum (+2,400 mm AFF).
                  </p>
                </div>
              </div>
            </div>

            <div className="case-sheet__details">
              <div className="case-sheet__facts">
                <div className="case-sheet__fact">
                  <span>GROSS FLOOR AREA</span>
                  <strong>6,850 SQ FT</strong>
                </div>
                <div className="case-sheet__fact">
                  <span>BUILD DURATION</span>
                  <strong>22 WEEKS</strong>
                </div>
                <div className="case-sheet__fact">
                  <span>VARIANCE VS BUDGET</span>
                  <strong>-1.4% UNDER</strong>
                </div>
              </div>

              <div className="case-sheet__table-wrap">
                <div className="case-sheet__table-title">REVISION LOG</div>
                <table className="case-sheet__table">
                  <thead>
                    <tr>
                      <th>REV</th>
                      <th>DATE</th>
                      <th>DESCRIPTION</th>
                      <th>BY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {REVISIONS.map((row) => (
                      <tr key={row.rev}>
                        <td className="mono-accent">{row.rev}</td>
                        <td>{row.date}</td>
                        <td>{row.note}</td>
                        <td>{row.by}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Stage Process Timeline */}
        <div className="process-block">
          <h3 className="process-block__heading">5-Stage Studio Workflow</h3>
          <div className="process-grid">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="process-card">
                <div className="process-card__top">
                  <span className="process-card__num">{item.step}</span>
                  <span className="process-card__dur">{item.duration}</span>
                </div>
                <h4 className="process-card__title">{item.title}</h4>
                <p className="process-card__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ + Studio Desk */}
        <div className="faq-grid">
          <div className="faq-list">
            <span className="sheet-tag">TECHNICAL FAQ</span>
            <h3 className="faq-heading">Common client &amp; permitting questions</h3>

            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <LuChevronDown aria-hidden="true" />
                  </button>
                  {isOpen && <p className="faq-item__answer">{faq.a}</p>}
                </div>
              );
            })}
          </div>

          <aside className="desk-card">
            <span className="desk-card__tag">PROJECT DESK // DIRECT</span>
            <h4 className="desk-card__title">Need a pre-purchase site check?</h4>
            <p className="desk-card__text">
              Send us your property listing or floorplan PDF. Our senior architect
              reviews structural feasibility and zoning headroom within 48 hours.
            </p>
            <ul className="desk-card__list">
              <li>
                <LuCircleCheck aria-hidden="true" /> Zoning &amp; FAR envelope summary
              </li>
              <li>
                <LuCircleCheck aria-hidden="true" /> Preliminary cost-per-sq-ft range
              </li>
              <li>
                <LuCircleCheck aria-hidden="true" /> Permit timeline estimate
              </li>
            </ul>
            <a href="#contact" className="btn btn--primary desk-card__btn">
              Submit Floorplan Brief
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
