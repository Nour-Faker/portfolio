# Nour Faker — Portfolio

A factual, single-page portfolio for **Nour Faker**, computer engineering student at
ENICarthage (Tunisia), focused on AI and backend engineering.

Built with React 19, Create React App, Framer Motion and plain CSS. No UI framework, no
backend, no analytics.

## What is inside

- **Hero** — positioning, real links, CV download and recent internship.
- **About** — education (ENICarthage, IPEIN, Lycée Pilote de Nabeul), languages and working
  principles.
- **Selected work** — six real GitHub projects with a case-study modal for each:
  - GitHub Review Agent — AI pull-request reviewer (Smartovate internship, 2026)
  - DevPulse — full-stack productivity tracker with a live demo
  - RAG PDF Q&A API — local-first retrieval pipeline
  - SmartEMS Tunisia — A* emergency routing, Humanovators 2.0 hackathon
  - StyleAI — FashionCLIP + Claude personal stylist
  - Wejheti — ML university-orientation assistant
- **Skills** — grouped by AI, backend, frontend and data/infrastructure, each linked to a
  project where the stack was used.
- **Experience** — Smartovate internship, Melkart Junior Entreprise, IEEE ENICarthage and four
  certifications.
- **Contact** — real email, LinkedIn, GitHub, phone and a form that opens a prepared email draft
  in the visitor's mail client.

## Run locally

```bash
npm install
npm start
```

Open <http://localhost:3000>.

## Build

```bash
npm run build
```

The production build is written to `build/`.

## Deploy to GitHub Pages

The repository is already configured for GitHub Pages:

- `homepage` is `"."` in `package.json`, so every asset uses a relative path and works under
  `https://<user>.github.io/<repo>/`.
- `.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it with
  the official GitHub Pages actions.

### First deployment

1. Create a repository on GitHub named `portfolio` (or any name you prefer).
2. From this folder:

   ```bash
   git init
   git add .
   git commit -m "Build portfolio"
   git branch -M main
   git remote add origin https://github.com/Nour-Faker/portfolio.git
   git push -u origin main
   ```

3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Wait for the **Deploy portfolio to GitHub Pages** workflow to finish.
5. The site is published at `https://nour-faker.github.io/portfolio/`.

If the repository is named `Nour-Faker.github.io`, the site is served at
`https://nour-faker.github.io/` instead. The relative asset paths work in both cases.

### Updating the CV

Replace `public/cv/Nour_Faker_CV_2026.pdf` with the new PDF, keep the same filename (or update
`profile.cv` in `src/data/portfolio.js`), then commit and push.

## Content maintenance

All factual content lives in one file:

```
src/data/portfolio.js
```

Edit the profile, stats, education, skills, projects, experience and certifications there. The
components read from it, so there is no duplicated copy.

Project images live in `public/projects/`:

- `github-review-agent.png` — real dashboard screenshot from the project repository.
- `wejheti.png` — real application screenshot from the project repository.
- `devpulse.png` — screenshot of the live DevPulse deployment.
- `rag-api-cover.svg`, `smartems-cover.svg`, `styleai-cover.svg` — original diagrams used as
  covers because those projects do not ship a public screenshot.

## Accessibility and quality notes

- Semantic landmarks, skip link, visible focus rings and labelled form fields.
- Project modal supports `Escape`, backdrop click, focus trap and restores focus on close.
- `prefers-reduced-motion` disables animations.
- Images have descriptive alt text; decorative shapes are hidden from screen readers.
- The contact form does not pretend to send anything: it opens the visitor's email client with a
  prepared message and says so.

## Stack

- React 19
- Create React App 5
- Framer Motion
- React Intersection Observer
- Google Fonts: Syne, Instrument Serif, Space Grotesk, Caveat
