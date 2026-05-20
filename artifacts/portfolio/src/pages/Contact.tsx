import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section aria-labelledby="page-heading" className="page-header">
        <h1 id="page-heading">Get in Touch</h1>
        <p>
          Have a project in mind, an internship opportunity, or just want to connect?
          Fill in the form below and I will get back to you within 48 hours.
        </p>
      </section>

      <div className="contact-layout">
        <aside aria-labelledby="contact-info-heading">
          <h2 id="contact-info-heading">Contact Details</h2>
          <p>Prefer a direct line? Reach out through any of the channels below.</p>
          <ul className="contact-detail-list" aria-label="Contact information">
            <li>
              <span className="detail-label">Email</span>
              <a
                href="mailto:hello@thiranex.dev"
                className="detail-value"
                aria-label="Send email to hello@thiranex.dev"
              >
                hello@thiranex.dev
              </a>
            </li>
            <li>
              <span className="detail-label">LinkedIn</span>
              <a
                href="https://linkedin.com/in/thiranex"
                className="detail-value"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile (opens in new tab)"
              >
                linkedin.com/in/thiranex
              </a>
            </li>
            <li>
              <span className="detail-label">GitHub</span>
              <a
                href="https://github.com/thiranex"
                className="detail-value"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile (opens in new tab)"
              >
                github.com/thiranex
              </a>
            </li>
            <li>
              <span className="detail-label">Response Time</span>
              <span className="detail-value">Within 48 hours</span>
            </li>
          </ul>
        </aside>

        <section aria-labelledby="form-heading" className="contact-form-section">
          <h2 id="form-heading">Send a Message</h2>

          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              style={{
                padding: "1.5rem",
                background: "#d1fae5",
                border: "1px solid #a7f3d0",
                borderRadius: "0.5rem",
                color: "#065f46",
                fontWeight: 600,
              }}
            >
              Thanks for your message! I will get back to you within 48 hours.
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
            >
              <p className="required-note">
                Fields marked <strong aria-hidden="true">*</strong>{" "}
                <span className="sr-only">required</span> are required.
              </p>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="first-name">
                    First Name <span className="required-star" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="first-name"
                    name="first-name"
                    autoComplete="given-name"
                    placeholder="Jane"
                    required
                    aria-required="true"
                    aria-describedby="first-name-hint"
                  />
                  <span className="field-hint" id="first-name-hint">Your given name.</span>
                </div>

                <div className="form-field">
                  <label htmlFor="last-name">
                    Last Name <span className="required-star" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="last-name"
                    name="last-name"
                    autoComplete="family-name"
                    placeholder="Smith"
                    required
                    aria-required="true"
                    aria-describedby="last-name-hint"
                  />
                  <span className="field-hint" id="last-name-hint">Your family name.</span>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="email">
                  Email Address <span className="required-star" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="jane.smith@example.com"
                  required
                  aria-required="true"
                  aria-describedby="email-hint"
                />
                <span className="field-hint" id="email-hint">
                  I will reply to this address. Format: name@domain.com
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="subject">
                  Subject <span className="required-star" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Internship Enquiry — Thiranex"
                  required
                  aria-required="true"
                  aria-describedby="subject-hint"
                />
                <span className="field-hint" id="subject-hint">
                  A brief summary of what your message is about.
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-type">
                  Enquiry Type <span className="required-star" aria-hidden="true">*</span>
                </label>
                <select
                  id="enquiry-type"
                  name="enquiry-type"
                  required
                  aria-required="true"
                  aria-describedby="enquiry-type-hint"
                  defaultValue=""
                >
                  <option value="" disabled>Select an enquiry type</option>
                  <option value="internship">Internship Opportunity</option>
                  <option value="collaboration">Project Collaboration</option>
                  <option value="freelance">Freelance Work</option>
                  <option value="general">General Enquiry</option>
                </select>
                <span className="field-hint" id="enquiry-type-hint">
                  Helps me route your message to the right context.
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="message">
                  Message <span className="required-star" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell me about your project, opportunity, or question…"
                  required
                  aria-required="true"
                  aria-describedby="message-hint"
                />
                <span className="field-hint" id="message-hint">
                  Please include as much context as you can. Minimum 20 characters.
                </span>
              </div>

              <div className="form-field">
                <button type="submit" className="submit-btn" aria-label="Submit contact form">
                  Send Message <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
