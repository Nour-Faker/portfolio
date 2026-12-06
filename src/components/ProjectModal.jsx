import { useEffect, useRef } from "react";
import { Close, ExternalLink, Github } from "./Icons";
import { asset } from "../lib/asset";

const focusable =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    previousFocus.current = document.activeElement;
    document.body.classList.add("modal-open");
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const nodes = Array.from(panelRef.current.querySelectorAll(focusable)).filter(
        (node) => node.offsetParent !== null,
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
      previousFocus.current?.focus?.();
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal" role="presentation">
      <div className="modal__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        ref={panelRef}
      >
        <button
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Close project details"
          ref={closeRef}
        >
          <Close />
        </button>

        <div className="modal__media">
          <img src={asset(project.image)} alt={project.imageAlt} />
          <div className="modal__media-meta">
            <span className="project-card__status">{project.status}</span>
            <span className="project-card__year">{project.year}</span>
          </div>
        </div>

        <div className="modal__body">
          <div className="modal__eyebrow">{project.category}</div>
          <h2 className="modal__title" id="project-modal-title">
            {project.title}
          </h2>
          <p className="modal__summary">{project.summary}</p>

          <div className="modal__grid">
            <div className="modal__section">
              <h4>
                <span aria-hidden="true" />
                Problem
              </h4>
              <p>{project.problem}</p>
            </div>
            <div className="modal__section">
              <h4>
                <span aria-hidden="true" />
                What I built
              </h4>
              <p>{project.built}</p>
            </div>
            <div className="modal__section">
              <h4>
                <span aria-hidden="true" />
                Result
              </h4>
              <p>{project.result}</p>
            </div>
          </div>

          <div className="modal__footer">
            <div className="modal__tech" aria-label="Technologies used">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="modal__actions">
              {project.links.demo && (
                <a
                  className="btn btn--rose btn--small"
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo
                  <ExternalLink />
                </a>
              )}
              <a
                className="btn btn--ghost btn--small"
                href={project.links.code}
                target="_blank"
                rel="noreferrer"
              >
                <Github />
                Source code
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
