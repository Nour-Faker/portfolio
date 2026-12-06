import { profile } from "../data/portfolio";
import { asset } from "../lib/asset";
import { Github, Linkedin, Mail } from "./Icons";

const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <a className="footer__brand" href="#home" aria-label={`${profile.name} — back to top`}>
              <span className="brand__mark" aria-hidden="true">
                NF
              </span>
              <span className="brand__text">
                <span className="brand__name">{profile.name}</span>
                <span className="brand__role">AI &amp; software engineer</span>
              </span>
            </a>
            <p className="footer__tagline">
              Computer engineering student at ENICarthage. Building AI systems, secure APIs and
              interfaces that make them useful.
            </p>
          </div>

          <div className="footer__nav">
            <div className="footer__col">
              <div className="footer__col-title">Navigate</div>
              {nav.map((item) => (
                <a className="footer__link" href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="footer__col">
              <div className="footer__col-title">Elsewhere</div>
              <a
                className="footer__link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="footer__link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a className="footer__link" href={`mailto:${profile.email}`}>
                Email
              </a>
              <a className="footer__link" href={asset(profile.cv)} download>
                Download CV
              </a>
            </div>

            <div className="footer__col">
              <div className="footer__col-title">Direct</div>
              <a className="footer__link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a className="footer__link" href={`tel:${profile.phoneHref}`}>
                {profile.phone}
              </a>
              <span className="footer__link">{profile.location}</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 {profile.name}. Built and maintained by me.</span>
          <span style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              style={{ display: "inline-flex" }}
            >
              <Github size={15} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              style={{ display: "inline-flex" }}
            >
              <Linkedin size={15} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              style={{ display: "inline-flex" }}
            >
              <Mail size={15} />
            </a>
            <span>React · CSS · GitHub Pages</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
