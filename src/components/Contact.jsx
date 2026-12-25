import { useState } from "react";
import { profile } from "../data/portfolio";
import { asset } from "../lib/asset";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "./Icons";

const emptyForm = { name: "", email: "", subject: "", message: "", _gotcha: "" };

const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nour-faker",
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/Nour-Faker",
    href: profile.github,
    icon: Github,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: Phone,
  },
];

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "A short message of at least 10 characters helps.";
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus({ type: "error", text: "Please check the highlighted fields." });
      return;
    }

    // Honeypot: silently pretend success for bots.
    if (form._gotcha) {
      setStatus({ type: "success", text: "Message sent. Thanks for reaching out." });
      setForm(emptyForm);
      return;
    }

    if (!profile.formEndpoint) {
      const subject = encodeURIComponent(
        form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`,
      );
      const body = encodeURIComponent(
        `Hi Nour,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const response = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || `Portfolio message from ${form.name.trim()}`,
          message: form.message.trim(),
          _subject: form.subject.trim() || `Portfolio message from ${form.name.trim()}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === "false" || data.success === false) {
        throw new Error(data.message || "Request failed");
      }

      setStatus({
        type: "success",
        text: "Message sent. I’ll get back to you as soon as I can.",
      });
      setForm(emptyForm);
    } catch (error) {
      setStatus({
        type: "error",
        text:
          "The message could not be sent right now. You can email me directly at " +
          profile.email +
          ".",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div>
          <div className="eyebrow">contact</div>
          <h2 className="contact__title">
            Let&apos;s build something <em>useful</em>.
          </h2>
          <p className="contact__lead">
            I&apos;m looking for an AI engineering or software engineering internship where I can
            own a real feature, learn from strong engineers and ship something people use.
          </p>

          <div className="contact__links">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              const external = link.href.startsWith("http");
              return (
                <a
                  className="contact-link"
                  href={link.href}
                  key={link.label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                >
                  <span className="contact-link__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span>
                    <span className="contact-link__label">{link.label}</span>
                    <span className="contact-link__value">{link.value}</span>
                  </span>
                </a>
              );
            })}
          </div>

          <div className="contact__cv">
            <a className="btn btn--primary" href={asset(profile.cv)} download>
              <Download />
              Download my CV
            </a>
            <span className="contact__location">
              <MapPin />
              {profile.location} · UTC+1
            </span>
          </div>
        </div>

        <div className="form-card">
          <h3 className="form-card__title">Send a message</h3>
          <p className="form-card__note">
            This form sends your message directly. I’ll receive it by email and reply to the
            address you provide.
          </p>

          <form className="form" onSubmit={submit} noValidate>
            <input
              type="text"
              name="_gotcha"
              value={form._gotcha}
              onChange={update}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, width: 0 }}
            />
            <div className="form__row">
              <div className={`field ${errors.name ? "field--error" : ""}`}>
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={update}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "error-name" : undefined}
                />
                {errors.name && (
                  <span className="field__error" id="error-name">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className={`field ${errors.email ? "field--error" : ""}`}>
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={update}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "error-email" : undefined}
                />
                {errors.email && (
                  <span className="field__error" id="error-email">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Internship, collaboration or a question"
                value={form.subject}
                onChange={update}
              />
            </div>

            <div className={`field ${errors.message ? "field--error" : ""}`}>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me what you are building and what you need."
                value={form.message}
                onChange={update}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "error-message" : undefined}
              />
              {errors.message && (
                <span className="field__error" id="error-message">
                  {errors.message}
                </span>
              )}
            </div>

            <button className="btn btn--primary form__submit" type="submit" disabled={sending}>
              {sending ? "Sending..." : "Send message"}
              <ArrowRight />
            </button>

            {status && (
              <div
                className={`form__status ${status.type === "error" ? "form__status--error" : ""}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </div>
            )}

            <p className="form__legal">
              Prefer email? Write directly to{" "}
              <a href={`mailto:${profile.email}`} style={{ textDecoration: "underline" }}>
                {profile.email}
              </a>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
