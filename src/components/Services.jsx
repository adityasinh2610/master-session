import {
  LuCompass,
  LuSofa,
  LuHammer,
  LuFileText,
  LuBox,
  LuClipboardCheck,
  LuArrowUpRight,
} from 'react-icons/lu';
import './Services.css';

const SERVICES = [
  {
    code: 'SRV-01',
    icon: LuCompass,
    title: 'Architectural Design',
    price: 'From $18,500',
    timeline: '8–14 Weeks',
    description:
      'Concept massing, zoning analysis, structural coordination, and full permit-ready architectural drawing sets for new builds.',
  },
  {
    code: 'SRV-02',
    icon: LuSofa,
    title: 'Interior Architecture',
    price: 'From $12,000',
    timeline: '6–10 Weeks',
    description:
      'Spatial reconfiguration, lighting layouts, natural stone and timber palettes, and curated FF&E specification packages.',
  },
  {
    code: 'SRV-03',
    icon: LuHammer,
    title: 'Turnkey Renovation',
    price: 'From $24,000',
    timeline: '12–24 Weeks',
    description:
      'End-to-end design-build delivery for historic townhouses, lofts, and flagship commercial interiors under one contract.',
  },
  {
    code: 'SRV-04',
    icon: LuBox,
    title: 'Bespoke Millwork & Joinery',
    price: 'From $6,800',
    timeline: '4–6 Weeks',
    description:
      '1:10 shop drawings for kitchens, architectural wall paneling, library shelving, and custom stone islands.',
  },
  {
    code: 'SRV-05',
    icon: LuFileText,
    title: 'Feasibility & Permitting',
    price: 'From $3,200',
    timeline: '2–3 Weeks',
    description:
      'Pre-purchase site assessments, code compliance checks, FAR calculations, and landmark preservation filings.',
  },
  {
    code: 'SRV-06',
    icon: LuClipboardCheck,
    title: 'Site Supervision & QA',
    price: 'From $2,400 / mo',
    timeline: 'Construction Phase',
    description:
      'Weekly contractor walkthroughs, RFI resolution, sample sign-offs, and snagging lists prior to final handover.',
  },
];

export default function Services() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="section blueprint-grid">
      <div className="container">
        <div className="section-header">
          <div className="section-header__main">
            <span className="sheet-tag">02 // SCOPE &amp; FEES</span>
            <h2 className="section-title">
              Structured architectural services with clear starting fees.
            </h2>
            <p className="section-subtitle">
              Select a standalone technical package or commission our studio for full
              design-to-handover delivery.
            </p>
          </div>
          <div className="section-meta">
            <div>FEE SCHEDULE 2026</div>
            <div>FIXED MILESTONE BILLING</div>
          </div>
        </div>

        <div className="services__grid">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.code} className="service-card">
                <div className="service-card__top">
                  <span className="service-card__code">{service.code}</span>
                  <span className="service-card__timeline">{service.timeline}</span>
                </div>

                <div className="service-card__icon">
                  <Icon aria-hidden="true" />
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <div className="service-card__footer">
                  <div>
                    <span className="service-card__price-label">STARTING FEE</span>
                    <strong className="service-card__price">{service.price}</strong>
                  </div>
                  <button
                    type="button"
                    className="service-card__link"
                    onClick={scrollToContact}
                    aria-label={`Inquire about ${service.title}`}
                  >
                    Inquire <LuArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
