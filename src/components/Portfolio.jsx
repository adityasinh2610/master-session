import { useState } from 'react';
import { LuMaximize2, LuX, LuMapPin, LuCalendar, LuRuler } from 'react-icons/lu';
import './Portfolio.css';

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Interior', 'Renovation'];

const PROJECTS = [
  {
    id: 1,
    sheet: 'SHT A-201',
    title: 'Courtyard Limestone Villa',
    category: 'Residential',
    location: 'Hudson Valley, NY',
    area: '4,200 sq ft',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85',
    summary:
      'Two-wing concrete and honed limestone residence oriented around a sheltered moss courtyard and passive solar clerestory.',
  },
  {
    id: 2,
    sheet: 'SHT A-204',
    title: 'Mercer Street Atelier',
    category: 'Commercial',
    location: 'SoHo, New York',
    area: '6,850 sq ft',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
    summary:
      'Cast-iron loft conversion into a daylight-filled flagship studio with acoustic oak baffles and blackened steel partitions.',
  },
  {
    id: 3,
    sheet: 'SHT A-209',
    title: 'Gramercy Oak Residence',
    category: 'Interior',
    location: 'Manhattan, NY',
    area: '2,650 sq ft',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    summary:
      'Full interior architecture with rift-cut white oak millwork, travertine hearth, and concealed linear illumination.',
  },
  {
    id: 4,
    sheet: 'SHT A-212',
    title: 'Cobble Hill Brownstone',
    category: 'Renovation',
    location: 'Brooklyn, NY',
    area: '3,900 sq ft',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85',
    summary:
      'Structural parlor-floor restoration with a rear steel-framed glass extension opening onto a sunken bluestone garden.',
  },
  {
    id: 5,
    sheet: 'SHT A-215',
    title: 'Kyoto Tea & Listening Bar',
    category: 'Commercial',
    location: 'Tribeca, NY',
    area: '1,800 sq ft',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1000&q=85',
    summary:
      'Intimate hospitality interior featuring hand-troweled lime plaster, charred cedar joinery, and custom brass fixtures.',
  },
  {
    id: 6,
    sheet: 'SHT A-218',
    title: 'Montauk Timber Pavilion',
    category: 'Residential',
    location: 'Long Island, NY',
    area: '3,150 sq ft',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85',
    summary:
      'Coastal cedar-clad pavilion engineered for salt-air durability with deep cantilevered eaves and panoramic ocean glazing.',
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <div className="section-header__main">
            <span className="sheet-tag">03 // DRAWING INDEX</span>
            <h2 className="section-title">Selected built works &amp; project sheets.</h2>
            <p className="section-subtitle">
              Filter our architectural archive by typology. Click any sheet to inspect
              project specifications and area metrics.
            </p>
          </div>

          <div className="portfolio__filters" role="tablist" aria-label="Project categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`portfolio__filter-btn ${
                  activeCategory === category ? 'is-active' : ''
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio__grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__media">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card__img"
                  loading="lazy"
                />
                <span className="project-card__sheet">{project.sheet}</span>
                <button
                  type="button"
                  className="project-card__zoom"
                  aria-label={`Inspect ${project.title}`}
                  onClick={() => setSelectedProject(project)}
                >
                  <LuMaximize2 aria-hidden="true" />
                </button>
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span>{project.category}</span>
                  <span>{project.location}</span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <div className="project-card__specs">
                  <span>AREA: {project.area}</span>
                  <span>HANDOVER: {project.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-modal__close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              <LuX />
            </button>

            <div className="project-modal__image-wrap">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>

            <div className="project-modal__info">
              <span className="sheet-tag">{selectedProject.sheet} // SPECIFICATION</span>
              <h3 id="modal-project-title">{selectedProject.title}</h3>
              <p className="project-modal__summary">{selectedProject.summary}</p>

              <div className="project-modal__facts">
                <div>
                  <LuMapPin aria-hidden="true" />
                  <span>{selectedProject.location}</span>
                </div>
                <div>
                  <LuRuler aria-hidden="true" />
                  <span>{selectedProject.area}</span>
                </div>
                <div>
                  <LuCalendar aria-hidden="true" />
                  <span>Handover {selectedProject.year}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
