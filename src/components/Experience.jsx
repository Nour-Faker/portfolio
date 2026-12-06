import FadeIn from "./FadeIn";
import { certifications, experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section section--tint">
      <div className="container">
        <FadeIn>
          <div className="section-head">
            <div>
              <div className="eyebrow">experience &amp; leadership</div>
              <h2 className="display">
                Work that had a <em>deadline</em>.
              </h2>
            </div>
            <p className="section-note">
              An AI internship, a junior enterprise and an engineering community — three places
              where I learned to ship with other people.
            </p>
          </div>
        </FadeIn>

        <div className="timeline">
          {experience.map((item, index) => (
            <FadeIn key={item.organisation} delay={index * 0.07}>
              <div className={`timeline__item timeline__item--${item.accent}`}>
                <div className="timeline__marker" aria-hidden="true" />
                <article className="timeline__card">
                  <div className="timeline__head">
                    <h3 className="timeline__role">{item.role}</h3>
                    <span className="timeline__period">{item.period}</span>
                  </div>
                  <div className="timeline__org">
                    {item.organisation} · {item.location}
                  </div>
                  <p className="timeline__summary">{item.summary}</p>

                  <ul className="timeline__points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="timeline__tech" aria-label="Technologies and skills">
                    {item.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </article>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <div className="certs-wrap">
            <div className="certs-head">
              <h3>Certifications</h3>
              <span>four, and counting</span>
            </div>
            <div className="certs">
              {certifications.map((cert) => (
                <article className={`cert cert--${cert.accent}`} key={cert.name}>
                  <div className="cert__short">{cert.short}</div>
                  <div className="cert__name">{cert.name}</div>
                  <div className="cert__issuer">{cert.issuer}</div>
                </article>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
