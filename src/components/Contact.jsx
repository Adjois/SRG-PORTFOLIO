import { useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';

/**
 * Representation directory, copyable direct contact email, and casting inquiry form.
 */
export default function Contact({ profile, representation }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    inquiryType: 'Audition / Casting',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section section--alt screen-only">
      <div className="container">
        <span className="eyebrow">Inquiries &amp; Representation</span>
        <h2 className="section-heading">Casting &amp; Direct Contact</h2>
        <p className="section-lead" style={{ marginBottom: '36px' }}>
          For theatrical, film, and press inquiries, please reach out to representation
          below or send a direct casting note.
        </p>

        <div className="contact__grid">
          <div>
            <div className="rep-cards">
              {representation.map((rep) => (
                <article key={rep.agency} className="rep-card">
                  <div className="rep-card__division">{rep.division}</div>
                  <h3 className="rep-card__agency">{rep.agency}</h3>
                  <p className="rep-card__details">
                    {rep.agent} · {rep.location}
                  </p>
                  <div className="rep-card__contact-line">
                    <a href={`mailto:${rep.email}`}>{rep.email}</a>
                    <span>{rep.phone}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="direct-email-box">
              <div>
                <span className="stat-item__label">Direct Desk</span>
                <span style={{ fontWeight: 500 }}>{profile.email}</span>
              </div>
              <button
                type="button"
                className="btn btn--outline"
                style={{ padding: '8px 14px', fontSize: '0.74rem' }}
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.55rem',
                fontWeight: 500,
                margin: '0 0 18px',
              }}
            >
              Send an Inquiry
            </h3>

            {submitted ? (
              <div className="form-status">
                Thank you, {formState.name || 'friend'}. Your{' '}
                <strong>{formState.inquiryType}</strong> note has been recorded in
                this preview. Connect a form endpoint (such as Formspree or Web3Forms)
                to route submissions directly to your inbox.
                <div style={{ marginTop: '14px' }}>
                  <button
                    type="button"
                    className="btn btn--outline"
                    style={{ padding: '8px 14px', fontSize: '0.74rem' }}
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        email: '',
                        inquiryType: 'Audition / Casting',
                        message: '',
                      });
                    }}
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <div className="form-grid">
                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Casting Director / Producer"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@studio.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-type">Subject</label>
                  <select
                    id="contact-type"
                    value={formState.inquiryType}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, inquiryType: e.target.value }))
                    }
                  >
                    <option value="Audition / Casting">Audition / Casting</option>
                    <option value="Script / Project Offer">Script / Project Offer</option>
                    <option value="Press / Interview">Press / Interview</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Project title, dates, shooting location, or sides details..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                  />
                </div>

                <button type="submit" className="btn btn--primary">
                  <Send size={14} aria-hidden="true" />
                  <span>Submit Inquiry</span>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
