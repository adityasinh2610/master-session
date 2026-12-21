import { useState } from 'react';
import { LuChevronLeft, LuChevronRight, LuStar, LuQuote } from 'react-icons/lu';
import './Testimonials.css';

const REVIEWS = [
  {
    id: 1,
    quote:
      'Arco’s drawing set was so thorough that our general contractor had zero change-order disputes across an 8-month brownstone gut renovation. Every stone reveal and oak joint landed on the exact millimeter.',
    author: 'Claire & Daniel Mercer',
    role: 'Homeowners — Cobble Hill Brownstone',
    project: 'SHT A-212',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'Helena and Marcus transformed a dark 6,850 sq ft cast-iron loft into a calm, acoustic studio. Their weekly site logs kept our board and investors completely aligned on budget and handover.',
    author: 'Jonathan Sato',
    role: 'Managing Partner — Mercer Atelier',
    project: 'SHT A-204',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'From initial solar orientation studies to bespoke walnut cabinetry, Arco brought architectural discipline without ego. We moved in two weeks ahead of our target date.',
    author: 'Elena Rostova',
    role: 'Private Client — Courtyard Limestone Villa',
    project: 'SHT A-201',
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const current = REVIEWS[activeIndex];

  return (
    <section id="testimonials" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <div className="section-header__main">
            <span className="sheet-tag">05 // CLIENT RECORDS</span>
            <h2 className="section-title">Verified handover reviews &amp; ratings.</h2>
          </div>

          <div className="rating-summary">
            <div className="rating-summary__score">4.9</div>
            <div>
              <div className="rating-summary__stars" aria-label="4.9 out of 5 stars">
                <LuStar aria-hidden="true" />
                <LuStar aria-hidden="true" />
                <LuStar aria-hidden="true" />
                <LuStar aria-hidden="true" />
                <LuStar aria-hidden="true" />
              </div>
              <span className="rating-summary__label">BASED ON 64 BUILT COMMISSIONS</span>
            </div>
          </div>
        </div>

        <div className="testimonial-stage">
          <div className="testimonial-card">
            <div className="testimonial-card__header">
              <span className="testimonial-card__quote-icon">
                <LuQuote aria-hidden="true" />
              </span>
              <span className="testimonial-card__ref">REF: {current.project}</span>
            </div>

            <blockquote className="testimonial-card__quote">“{current.quote}”</blockquote>

            <div className="testimonial-card__footer">
              <div>
                <strong className="testimonial-card__author">{current.author}</strong>
                <span className="testimonial-card__role">{current.role}</span>
              </div>

              <div className="testimonial-controls">
                <button
                  type="button"
                  className="testimonial-controls__btn"
                  aria-label="Previous testimonial"
                  onClick={handlePrev}
                >
                  <LuChevronLeft />
                </button>
                <span className="testimonial-controls__counter">
                  0{activeIndex + 1} / 0{REVIEWS.length}
                </span>
                <button
                  type="button"
                  className="testimonial-controls__btn"
                  aria-label="Next testimonial"
                  onClick={handleNext}
                >
                  <LuChevronRight />
                </button>
              </div>
            </div>
          </div>

          <div className="testimonial-dots" role="tablist" aria-label="Select testimonial">
            {REVIEWS.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View review by ${rev.author}`}
                className={`testimonial-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
