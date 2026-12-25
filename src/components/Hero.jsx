import { motion } from "framer-motion";
import { profile, stats } from "../data/portfolio";
import { asset } from "../lib/asset";
import {
  ArrowDown,
  ArrowRight,
  Code,
  Download,
  Github,
  MapPin,
} from "./Icons";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 0.7, 0.25, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.div
            className="availability"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <span className="availability__dot" aria-hidden="true" />
            {profile.availability}
          </motion.div>

          <motion.h1
            className="hero__title"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            Hi, I&apos;m <span className="hero__name">{profile.name}</span>
            {"."}
            <br />
            I build <em>intelligent</em> systems
            <br />
            end to end.
          </motion.h1>

          <motion.p
            className="hero__lead"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            Computer engineering student at <strong>ENICarthage</strong>, focused on AI and
            backend engineering. I turn ideas into working systems — LLM agents, RAG pipelines,
            secure APIs and the interfaces that make them usable.
          </motion.p>

          <motion.div
            className="hero__actions"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <a className="btn btn--primary" href="#work">
              View selected work
              <ArrowRight />
            </a>
            <a className="btn btn--ghost" href={asset(profile.cv)} download>
              <Download />
              Download CV
            </a>
          </motion.div>

          <motion.div
            className="hero__meta"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
          >
            <span>
              <MapPin />
              {profile.location}
            </span>
            <span>
              <Code />
              AI &amp; software engineering
            </span>
            <span>
              <Github />
              <a href={profile.github} target="_blank" rel="noreferrer">
                {profile.publicRepos} public repositories
              </a>
            </span>
          </motion.div>

          <motion.div
            className="hero__stats"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
          >
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <div className="stat__value">{stat.value}</div>
                <div className="stat__label">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 0.7, 0.25, 1] }}
        >
          <div className="hero__halo" aria-hidden="true" />

          <div className="portrait">
            <div className="portrait__frame">
              <img
                className="portrait__img"
                src={asset("/nour.jpg")}
                alt="Portrait of Nour Faker"
                width="960"
                height="1280"
                fetchPriority="high"
              />
            </div>

            <div className="portrait__badge">
              <span className="portrait__badge-icon" aria-hidden="true">
                <Code />
              </span>
              <span>
                <span className="portrait__badge-label">Recent internship</span>
                <span className="portrait__badge-value">
                  AI code review agent · FastAPI + Azure OpenAI
                </span>
              </span>
            </div>
          </div>

          <div className="code-card" aria-hidden="true">
            <div className="code-card__bar">
              <span />
              <span />
              <span />
              <span className="code-card__file">nour.config.ts</span>
            </div>
            <div className="code-card__body">
              <div className="code-line">
                <span className="code-com">{"// last internship"}</span>
              </div>
              <div className="code-line">
                <span className="code-key">role</span>
                <span className="code-punc">: </span>
                <span className="code-str">&quot;AI Engineer Intern&quot;</span>
                <span className="code-punc">,</span>
              </div>
              <div className="code-line">
                <span className="code-key">company</span>
                <span className="code-punc">: </span>
                <span className="code-str">&quot;Smartovate&quot;</span>
                <span className="code-punc">,</span>
              </div>
              <div className="code-line">
                <span className="code-key">focus</span>
                <span className="code-punc">: [</span>
                <span className="code-str">&quot;LLM agents&quot;</span>
                <span className="code-punc">,</span>
              </div>
              <div className="code-line">
                <span className="code-punc"> </span>
                <span className="code-str">&quot;RAG&quot;</span>
                <span className="code-punc">, </span>
                <span className="code-str">&quot;FastAPI&quot;</span>
                <span className="code-punc">],</span>
              </div>
              <div className="code-line">
                <span className="code-key">location</span>
                <span className="code-punc">: </span>
                <span className="code-str">&quot;Tunis, TN&quot;</span>
                <span className="code-punc">,</span>
              </div>
              <div className="code-line">
                <span className="code-key">currently</span>
                <span className="code-punc">: </span>
                <span className="code-str">&quot;building with LLMs&quot;</span>
                <span className="code-punc">,</span>
              </div>
              <div className="code-line">
                <span className="code-key">open_to</span>
                <span className="code-punc">: </span>
                <span className="code-str">&quot;internships&quot;</span>
                <span className="code-punc">,</span>
              </div>
              <div className="code-line">
                <span className="code-punc">{"}"}</span>
              </div>
            </div>
          </div>

          <div className="hero__vertical" aria-hidden="true">
            Portfolio · 2026
          </div>
        </motion.div>
      </div>

      <a className="hero__scroll" href="#about">
        Scroll to explore
        <ArrowDown />
      </a>
    </section>
  );
}
