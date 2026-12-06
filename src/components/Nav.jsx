import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { asset } from "../lib/asset";
import { Download } from "./Icons";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", ...links.map((l) => l.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-32% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.75] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const go = () => setOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
        <div className="nav__inner">
          <a className="brand" href="#home" aria-label={`${profile.name} — home`}>
            <span className="brand__mark" aria-hidden="true">
              NF
            </span>
            <span className="brand__text">
              <span className="brand__name">{profile.name}</span>
              <span className="brand__role">{profile.focus}</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav__link ${active === link.id ? "nav__link--active" : ""}`}
                aria-current={active === link.id ? "page" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a className="btn btn--primary btn--small nav__cv" href={asset(profile.cv)} download>
              <Download />
              Download CV
            </a>
            <button
              type="button"
              className={`nav__toggle ${open ? "nav__toggle--open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`nav__mobile ${open ? "nav__mobile--open" : ""}`}>
        {links.map((link) => (
          <a key={link.id} className="nav__mobile-link" href={`#${link.id}`} onClick={go}>
            {link.label}
            <span>0{links.indexOf(link) + 1}</span>
          </a>
        ))}
        <a className="btn btn--primary" href={asset(profile.cv)} download onClick={go}>
          <Download />
          Download CV
        </a>
      </div>
    </>
  );
}
