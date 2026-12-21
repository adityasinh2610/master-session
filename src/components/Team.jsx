import { LuLinkedin, LuMail } from 'react-icons/lu';
import './Team.css';

const TEAM_MEMBERS = [
  {
    name: 'Marcus Vance, AIA',
    role: 'Founding Principal Architect',
    credential: 'NY LIC #048291',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=85',
    bio: 'Leads residential massing, zoning strategy, and structural coordination across all new-build commissions.',
  },
  {
    name: 'Helena Lin, NCIDQ',
    role: 'Director of Interior Architecture',
    credential: 'LEED AP ID+C',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
    bio: 'Oversees material palettes, acoustic planning, lighting design, and bespoke millwork detailing.',
  },
  {
    name: 'David Koster, PE',
    role: 'Senior Technical & Site Lead',
    credential: 'B.ARCH / M.ENG',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85',
    bio: 'Manages construction documentation, contractor tender reviews, and weekly on-site quality assurance.',
  },
  {
    name: 'Sora Takahashi',
    role: 'Associate — Millwork & Visualization',
    credential: 'M.ARCH',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=85',
    bio: 'Produces 1:10 joinery shop drawings, daylighting simulations, and tactile client material boards.',
  },
];

export default function Team() {
  return (
    <section id="team" className="section section--paper">
      <div className="container">
        <div className="section-header">
          <div className="section-header__main">
            <span className="sheet-tag">06 // PRACTICE TEAM</span>
            <h2 className="section-title">Registered architects &amp; interior leads.</h2>
            <p className="section-subtitle">
              Every project is led directly by a principal from initial sketch through
              final site sign-off.
            </p>
          </div>
          <div className="section-meta">
            <div>STUDIO ROSTER</div>
            <div>NEW YORK &amp; HUDSON</div>
          </div>
        </div>

        <div className="team__grid">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.name} className="team-card">
              <div className="team-card__photo-wrap">
                <img
                  src={member.image}
                  alt={member.name}
                  className="team-card__photo"
                  loading="lazy"
                />
                <span className="team-card__cred">{member.credential}</span>
              </div>

              <div className="team-card__body">
                <h3 className="team-card__name">{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p className="team-card__bio">{member.bio}</p>

                <div className="team-card__links">
                  <a
                    href="#contact"
                    aria-label={`Email ${member.name}`}
                    className="team-card__social"
                  >
                    <LuMail aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    aria-label={`${member.name} LinkedIn`}
                    className="team-card__social"
                  >
                    <LuLinkedin aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
