import { useMemo, useState } from "react";
import FadeIn from "./FadeIn";
import ProjectModal from "./ProjectModal";
import { filters, profile, projects } from "../data/portfolio";
import { asset } from "../lib/asset";
import { ArrowRight, ExternalLink, Github } from "./Icons";

function statusClass(status) {
  if (status === "Live") return "project-card__status--live";
  if (status === "Internship") return "project-card__status--internship";
  return "";
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () =>
      activeFilter === "all"
        ? projects
        : projects.filter((project) => project.filters.includes(activeFilter)),
    [activeFilter],
  );

  return (
    <section id="work" className="section section--paper">
      <div className="container">
        <FadeIn>
          <div className="section-head projects__head">
            <div>
              <div className="eyebrow">selected work</div>
              <h2 className="display">
                Six projects, <em>real constraints</em>.
              </h2>
            </div>
            <p className="section-note">
              AI agents, RAG pipelines, full-stack products and a hackathon routing system. Each
              card opens the problem, the build and the outcome.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.id}
                className={`filter ${activeFilter === filter.id ? "filter--active" : ""}`}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="projects__grid">
          {visible.map((project, index) => (
            <FadeIn key={project.id} delay={Math.min(index * 0.05, 0.2)}>
              <article
                className="project-card"
                id={`project-${project.id}`}
                aria-labelledby={`project-title-${project.id}`}
              >
                <div className="project-card__media">
                  <img
                    className="project-card__img"
                    src={asset(project.image)}
                    alt={project.imageAlt}
                    loading="lazy"
                  />
                  <span className={`project-card__status ${statusClass(project.status)}`}>
                    {project.status}
                  </span>
                  <span className="project-card__year">{project.year}</span>
                </div>

                <div className="project-card__body">
                  <div className="project-card__cat">{project.category}</div>
                  <h3 className="project-card__title" id={`project-title-${project.id}`}>
                    {project.title}
                  </h3>
                  <p className="project-card__summary">{project.summary}</p>

                  <div className="project-card__tech">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                    {project.tech.length > 3 && <span>+{project.tech.length - 3}</span>}
                  </div>

                  <div className="project-card__actions">
                    <button
                      type="button"
                      className="project-card__more"
                      onClick={() => setSelected(project)}
                    >
                      Read case study
                      <ArrowRight />
                    </button>

                    <div className="project-card__icons">
                      <a
                        className="icon-link"
                        href={project.links.code}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} source code on GitHub`}
                        title="Source code"
                      >
                        <Github />
                      </a>
                      {project.links.demo && (
                        <a
                          className="icon-link"
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          title="Live demo"
                        >
                          <ExternalLink />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <div className="github-banner">
            <div className="github-banner__text">
              <span className="github-banner__icon" aria-hidden="true">
                <Github size={22} />
              </span>
              <div>
                <div className="github-banner__title">More experiments on GitHub</div>
                <div className="github-banner__sub">
                  {profile.publicRepos} public repositories — APIs, computer vision, ML notebooks and web apps.
                </div>
              </div>
            </div>
            <a
              className="btn btn--ghost btn--small"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              style={{ borderColor: "rgba(252,248,241,0.32)", color: "var(--paper)" }}
            >
              Browse all repositories
              <ArrowRight />
            </a>
          </div>
        </FadeIn>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
