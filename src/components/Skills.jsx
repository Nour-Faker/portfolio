import FadeIn from "./FadeIn";
import { skillGroups } from "../data/portfolio";
import { ArrowRight } from "./Icons";

export default function Skills() {
  return (
    <section id="skills" className="section section--tint">
      <div className="container">
        <FadeIn>
          <div className="section-head">
            <div>
              <div className="eyebrow">toolbox</div>
              <h2 className="display">
                What I <em>build with</em>.
              </h2>
            </div>
            <p className="section-note">
              Not a list of logos — each group points to a project where the stack did real work.
            </p>
          </div>
        </FadeIn>

        <div className="skills__grid">
          {skillGroups.map((group, index) => (
            <FadeIn key={group.id} delay={index * 0.06}>
              <article className={`skill-card skill-card--${group.tint}`}>
                <div className="skill-card__top">
                  <div>
                    <h3 className="skill-card__title">{group.title}</h3>
                    <p className="skill-card__note">{group.note}</p>
                  </div>
                  <span className="skill-card__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>

                <div className="tags">
                  {group.skills.map((skill) => (
                    <span className="tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>

                <a className="skill-card__proof" href={group.proof.href}>
                  {group.proof.label}
                  <ArrowRight />
                </a>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
