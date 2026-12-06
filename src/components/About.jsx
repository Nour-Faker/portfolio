import FadeIn from "./FadeIn";
import { education, languages, principles, profile } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="section section--paper">
      <div className="container">
        <FadeIn>
          <div className="section-head">
            <div>
              <div className="eyebrow">about me</div>
              <h2 className="display">
                Curious about the layer <em>below</em>.
              </h2>
            </div>
            <p className="section-note">
              Computer engineering student, AI builder and backend developer — based in Tunis,
              Tunisia.
            </p>
          </div>
        </FadeIn>

        <div className="about__grid">
          <FadeIn>
            <div className="prose">
              <p>
                I&apos;m <strong>{profile.name}</strong>, a computer engineering student at{" "}
                <strong>ENICarthage</strong> specializing in artificial intelligence. Before
                engineering school, I spent two years in intensive preparatory classes at{" "}
                <strong>IPEIN</strong> — which is probably why I still enjoy taking a system apart
                before using it.
              </p>
              <p>
                My work sits between <strong>AI and software engineering</strong>: LLM agents,
                retrieval-augmented generation, FastAPI backends, PostgreSQL data models and the
                React interfaces that make them usable. During my internship at{" "}
                <strong>Smartovate</strong>, I built and deployed a GitHub pull-request review
                agent that automates the first pass of a code review.
              </p>
              <p>
                I care about the whole path — not just the model. A feature is finished when it
                has a clear API contract, sensible errors, tests, logs and a deployment story.
                That is the standard I try to hold myself to, and the one I like to explain.
              </p>
            </div>

            <div className="principles">
              {principles.map((item, index) => (
                <div className="principle" key={item.title}>
                  <div className="principle__num" aria-hidden="true">
                    0{index + 1}
                  </div>
                  <div>
                    <div className="principle__title">{item.title}</div>
                    <p className="principle__text">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <div className="about__side">
            <FadeIn delay={0.1}>
              <div className="side-card">
                <div className="side-card__kicker">education</div>
                <h3 className="side-card__title">Where I learned to build</h3>
                <div className="edu-list">
                  {education.map((item) => (
                    <div className="edu-item" key={item.school}>
                      <div className="edu-item__school">{item.school}</div>
                      <div className="edu-item__degree">{item.degree}</div>
                      <div className="edu-item__meta">
                        {item.detail} · {item.place}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.18}>
              <div className="side-card side-card--dark">
                <div className="side-card__kicker">languages</div>
                <h3 className="side-card__title">Four languages, one habit: listen first.</h3>
                <div className="lang-list">
                  {languages.map((language) => (
                    <div className="lang" key={language.name}>
                      <span className="lang__name">{language.name}</span>
                      <span className="lang__level">{language.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
