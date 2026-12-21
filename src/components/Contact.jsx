import { useState } from 'react';
import { LuMapPin, LuPhone, LuMail, LuClock, LuSend, LuCircleCheck } from 'react-icons/lu';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  projectType: 'Residential New Build',
  budget: '$150k – $350k',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <section id="contact" className="section blueprint-grid">
      <div className="container">
        <div className="section-header">
          <div className="section-header__main">
            <span className="sheet-tag">07 // PROJECT DESK</span>
            <h2 className="section-title">Start a conversation or request a fee brief.</h2>
            <p className="section-subtitle">
              Share your site address, target timeline, and scope. We respond within one
              business day with available consultation slots.
            </p>
          </div>
          <div className="section-meta">
            <div>NEW COMMISSIONS</div>
            <div>Q1–Q2 2027 OPEN</div>
          </div>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <LuMapPin aria-hidden="true" />
              </div>
              <div>
                <span className="contact-info-card__label">STUDIO ADDRESS</span>
                <strong>412 Mercer Street, Suite 4B</strong>
                <p>New York, NY 10013</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <LuPhone aria-hidden="true" />
              </div>
              <div>
                <span className="contact-info-card__label">DIRECT LINE</span>
                <strong>+1 (212) 555-0194</strong>
                <p>Studio Desk &amp; Site Inquiries</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <LuMail aria-hidden="true" />
              </div>
              <div>
                <span className="contact-info-card__label">ELECTRONIC MAIL</span>
                <strong>studio@arco-practice.com</strong>
                <p>Drawings &amp; RFP Submissions</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <LuClock aria-hidden="true" />
              </div>
              <div>
                <span className="contact-info-card__label">STUDIO HOURS</span>
                <strong>Mon – Fri: 09:00 – 18:30</strong>
                <p>Saturday site visits by appointment</p>
              </div>
            </div>
          </div>

          <div className="contact__form-wrap">
            {submitted ? (
              <div className="contact__success" role="status">
                <LuCircleCheck className="contact__success-icon" aria-hidden="true" />
                <h3>Project Brief Logged</h3>
                <p>
                  Thank you, <strong>{formData.name}</strong>. Your inquiry for{' '}
                  <strong>{formData.projectType}</strong> ({formData.budget}) has been
                  assigned to our Project Desk. We will reply to{' '}
                  <strong>{formData.email}</strong> within 24 hours.
                </p>
                <button type="button" className="btn btn--outline" onClick={handleReset}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__header">
                  <span>PROJECT BRIEF FORM // DOC-RFP</span>
                  <span>REQUIRED FIELDS *</span>
                </div>

                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Jordan Ellis"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      placeholder="jordan@company.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="contact-type">Project Typology</label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                    >
                      <option value="Residential New Build">Residential New Build</option>
                      <option value="Townhouse Renovation">Townhouse Renovation</option>
                      <option value="Interior Architecture">Interior Architecture</option>
                      <option value="Commercial / Studio">Commercial / Studio</option>
                      <option value="Feasibility Study">Feasibility Study</option>
                    </select>
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="contact-budget">Estimated Build Budget</label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="$75k – $150k">$75k – $150k</option>
                      <option value="$150k – $350k">$150k – $350k</option>
                      <option value="$350k – $750k">$350k – $750k</option>
                      <option value="$750k+">$750k+</option>
                    </select>
                  </div>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-message">Site Location &amp; Project Notes *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Share approximate square footage, neighborhood, and desired handover window..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn--primary contact-form__submit">
                  Submit Project Brief <LuSend aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
