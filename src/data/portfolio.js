export const profile = {
  name: "Nour Faker",
  firstName: "Nour",
  lastName: "Faker",
  role: "Computer Engineering Student",
  focus: "AI & Software Engineering Student",
  location: "Tunis, Tunisia",
  email: "nour.faker@enicar.ucar.tn",
  phone: "+216 96 870 120",
  phoneHref: "+21696870120",
  github: "https://github.com/Nour-Faker",
  linkedin: "https://www.linkedin.com/in/nour-faker-82b691386",
  cv: "/cv/Nour_Faker_CV_2026.pdf",
  publicRepos: 12,
  availability: "Open to AI & software engineering internships",
  // Contact form endpoint (FormSubmit AJAX). First submission requires one email confirmation.
  formEndpoint: "https://formsubmit.co/ajax/nour.faker@enicar.ucar.tn",
  // Visitor analytics (GoatCounter, free, no cookies).
  // 1) Sign up at https://www.goatcounter.com/signup and use code: nour-faker
  // 2) Then you can see visitors here: https://nour-faker.goatcounter.com
  analytics: {
    goatcounter: "nour-faker",
  },
  summary:
    "I build AI systems end to end, from LLM agents and RAG pipelines to FastAPI backends and React interfaces. I'm a computer engineering student at ENICarthage, and most recently I built and deployed an LLM-powered PR review agent during my AI engineering internship at Smartovate.",
  shortBio:
    "I like the part where an idea becomes a working system: the data model, the API, the interface, the tests, and the explanation of why it works. My favorite projects are the ones where the AI is useful because the engineering around it is solid.",
};

export const stats = [
  { value: String(profile.publicRepos), label: "public repositories" },
  { value: "6", label: "selected projects" },
  { value: "4", label: "certifications" },
  { value: "37", label: "tests in the review agent" },
];

export const socials = [
  { label: "GitHub", value: "github.com/Nour-Faker", href: profile.github, icon: "github" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nour-faker",
    href: profile.linkedin,
    icon: "linkedin",
  },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
];

export const education = [
  {
    school: "École Nationale des Ingénieurs de Carthage",
    short: "ENICarthage",
    degree: "Engineering degree in Computer Science",
    detail: "AI specialization · 2024 – present",
    place: "Carthage, Tunisia",
  },
  {
    school: "Institut Préparatoire aux Études d'Ingénieurs de Nabeul",
    short: "IPEIN",
    degree: "Preparatory classes in Physics & Chemistry",
    detail: "2023 — 2025",
    place: "Nabeul, Tunisia",
  },
  {
    school: "Lycée Pilote de Nabeul",
    short: "LPN",
    degree: "Baccalauréat",
    detail: "Tunisian baccalaureate",
    place: "Nabeul, Tunisia",
  },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "C1" },
  { name: "English", level: "C1" },
  { name: "German", level: "A2" },
];

export const principles = [
  {
    title: "Understand the layer below",
    text: "I build RAG without hiding the retrieval behind a framework, so I can explain every chunk, embedding, and score. Debugging retrieval failures taught me more than any tutorial.",
  },
  {
    title: "Make it observable",
    text: "Logs, health checks, structured errors and tests are part of the feature — not something added at the end.",
  },
  {
    title: "Ship the whole path",
    text: "A model is not a product. I connect the API, the database, the interface, and the deployment so the idea survives contact with real users.",
  },
];

export const skillGroups = [
  {
    id: "ai",
    title: "AI & LLM systems",
    tint: "rose",
    note: "From retrieval to a grounded answer.",
    skills: [
      "LLMs",
      "RAG",
      "Agentic systems",
      "Prompt engineering",
      "Azure OpenAI",
      "Ollama",
      "ChromaDB",
      "Qdrant",
      "OpenCV",
      "MediaPipe",
      "scikit-learn",
      "pandas / NumPy",
    ],
    proof: { label: "GitHub Review Agent", href: "#project-github-review-agent" },
  },
  {
    id: "backend",
    title: "Backend & APIs",
    tint: "sage",
    note: "Typed contracts, secure routes, real tests.",
    skills: [
      "Python",
      "FastAPI",
      "REST APIs",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "JWT",
      "RBAC",
      "pytest",
      "WebSockets",
      "Java",
      "PHP",
      "Laravel",
      "C / C++",
    ],
    proof: { label: "DevPulse", href: "#project-devpulse" },
  },
  {
    id: "frontend",
    title: "Frontend",
    tint: "amber",
    note: "Interfaces that make the backend usable.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "HTML / CSS",
      "Accessibility",
    ],
    proof: { label: "SmartEMS Tunisia", href: "#project-smartems-tunisia" },
  },
  {
    id: "data",
    title: "Data & infrastructure",
    tint: "ink",
    note: "Model it, containerise it, deploy it.",
    skills: [
      "SQL",
      "Oracle Database",
      "PL/SQL",
      "Docker",
      "Git / GitHub",
      "GitHub Actions",
      "Azure",
      "Linux",
      "Vercel",
      "Render",
    ],
    proof: { label: "RAG PDF Q&A API", href: "#project-rag-api" },
  },
];

export const projects = [
  {
    id: "github-review-agent",
    title: "GitHub Review Agent",
    category: "AI agent",
    filters: ["ai", "backend"],
    status: "Internship",
    year: "2026",
    summary:
      "An AI agent that reviews pull requests with GPT-5-mini and posts structured, severity-ranked comments directly on GitHub.",
    image: "/projects/github-review-agent.png",
    imageAlt: "GitHub Review Agent analytics dashboard",
    tech: ["Python", "FastAPI", "Azure OpenAI", "GitHub Webhooks", "Docker", "GitHub Actions"],
    links: { code: "https://github.com/Nour-Faker/github-review-agent" },
    problem:
      "Pull request reviews are slow and inconsistent. Teams need a reliable first pass that catches bugs and security issues before a human reviewer opens the diff.",
    built:
      "A FastAPI service that verifies GitHub webhooks with HMAC-SHA256, extracts the diff, asks GPT-5-mini for a structured analysis, classifies severity, rate-limits and deduplicates responses, then comments on the PR. A React dashboard shows reviews, agent chat and metrics.",
    result:
      "Deployed to Azure App Service through GitHub Actions, containerised with Docker, and covered by 37 passing tests during the Smartovate internship.",
    featured: true,
  },
  {
    id: "devpulse",
    title: "DevPulse",
    category: "Full stack",
    filters: ["backend", "frontend"],
    status: "Live",
    year: "2026",
    summary:
      "A developer productivity tracker with work-session logging, an analytics dashboard and AI-generated weekly summaries.",
    image: "/projects/devpulse.png",
    imageAlt: "DevPulse productivity dashboard",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Groq / Llama 3", "Docker"],
    links: {
      code: "https://github.com/Nour-Faker/devpulse",
      demo: "https://devpulse-one-bice.vercel.app",
    },
    problem:
      "Developers track time in scattered tools but rarely see how their sessions, projects and mood connect across a week.",
    built:
      "JWT authentication, project and session CRUD, daily goals, charts, CSV export, dark mode and a Pomodoro timer. A Groq-hosted Llama 3 model writes weekly summaries and suggests session titles from history.",
    result:
      "Deployed as a React front end on Vercel with a FastAPI + PostgreSQL API on Render. The public demo is live.",
    featured: true,
  },
  {
    id: "rag-api",
    title: "RAG PDF Q&A API",
    category: "RAG",
    filters: ["ai", "backend"],
    status: "Open source",
    year: "2026",
    summary:
      "A local-first retrieval-augmented generation API that answers questions about any PDF and returns the exact sources it used.",
    image: "/projects/rag-api-cover.svg",
    imageAlt: "Diagram of the RAG PDF Q&A pipeline",
    tech: ["Python", "FastAPI", "ChromaDB", "Ollama", "Cross-encoder", "Docker"],
    links: { code: "https://github.com/Nour-Faker/rag-api" },
    problem:
      "Most RAG tutorials hide the pipeline behind LangChain. That makes retrieval failures hard to diagnose and answers hard to trust.",
    built:
      "The full pipeline by hand: pypdf extraction, recursive 500-token chunking with overlap, nomic embeddings through Ollama, cosine search in ChromaDB, cross-encoder reranking from ten candidates to three, and a local LLM answer with sources and similarity scores.",
    result:
      "Runs entirely offline with no API key, no cloud cost and no document leaving the machine. Packaged with Docker Compose and a documented API.",
  },
  {
    id: "smartems-tunisia",
    title: "SmartEMS Tunisia",
    category: "Geospatial AI",
    filters: ["ai", "frontend"],
    status: "Hackathon",
    year: "2026",
    summary:
      "A real-time emergency dispatch system that routes Tunisian ambulances with A* and re-routes them around blockages.",
    image: "/projects/smartems-cover.svg",
    imageAlt: "Illustration of an optimised emergency route across a city map",
    tech: ["Python", "OSMnx", "NetworkX", "Streamlit", "Folium", "Pandas"],
    links: { code: "https://github.com/Nour-Faker/SmartEMS-Tunisia" },
    problem:
      "Emergency coordination is often manual: no optimal route, no live re-optimisation, and no shared view between dispatcher and driver.",
    built:
      "A real map of Tunis loaded with OSMnx, an A* router with dynamic re-routing, a 1–5 triage score, automatic ambulance selection, and separate Streamlit interfaces for the dispatcher and the driver.",
    result:
      "Built for the Humanovators 2.0 hackathon, Challenge 1: dynamic vehicle routing for emergency medical services.",
  },
  {
    id: "styleai",
    title: "StyleAI",
    category: "Applied AI",
    filters: ["ai", "frontend"],
    status: "In progress",
    year: "2026",
    summary:
      "An AI personal stylist that tags your own wardrobe with FashionCLIP and recommends outfits using Claude and the day's weather.",
    image: "/projects/styleai-cover.svg",
    imageAlt: "Illustration of the StyleAI wardrobe and stylist chat",
    tech: ["FastAPI", "FashionCLIP", "Qdrant", "Claude", "Next.js", "Tailwind"],
    links: { code: "https://github.com/Nour-Faker/StyleAI" },
    problem:
      "Generic outfit recommendations ignore what is actually in your wardrobe, the current weather and the way you describe your own style.",
    built:
      "A FastAPI backend that auto-tags uploaded clothes with FashionCLIP, stores embeddings in Qdrant and powers a Claude Haiku stylist chat. Weather-aware suggestions use Open-Meteo, and the Next.js front end includes a wardrobe and a chat page.",
    result:
      "A working full-stack prototype with backend tests, local image storage and a clean separation between the AI, API and interface layers.",
  },
  {
    id: "wejheti",
    title: "Wejheti",
    category: "Machine learning",
    filters: ["ai", "backend"],
    status: "Open source",
    year: "2026",
    summary:
      "An orientation assistant that recommends Tunisian university programmes from a student's baccalaureate type and score.",
    image: "/projects/wejheti.png",
    imageAlt: "Wejheti university orientation interface",
    tech: ["Python", "FastAPI", "Streamlit", "scikit-learn", "Pandas"],
    links: { code: "https://github.com/Nour-Faker/Wejheti" },
    problem:
      "After the Tunisian baccalaureate, choosing a programme is stressful and the admission thresholds are hard to interpret.",
    built:
      "Historical admission data cleaned and normalised, features engineered around bac type and score, and a recommendation engine that separates ambitious, realistic and safe programmes. Exposed through FastAPI endpoints and a Streamlit interface.",
    result:
      "A documented, reproducible pipeline that turns public admission data into personalised, explainable recommendations.",
  },
];

export const experience = [
  {
    role: "AI Engineer Intern",
    organisation: "Smartovate Ltd.",
    period: "Jul 2026 — Aug 2026",
    location: "Tunisia",
    summary:
      "Built and shipped an AI pull-request review agent for GitHub pull requests.",
    points: [
      "Built the FastAPI agent with GitHub webhooks and Azure OpenAI (GPT-5-mini): diff extraction, severity classification, rate limiting and automated PR comments.",
      "Secured webhook events with HMAC-SHA256 verification and added safeguards against duplicate bot responses and review loops.",
      "Containerised with Docker, deployed on Azure App Service and integrated GitHub Actions CI with 37 passing tests. Contributed to the React review dashboard.",
    ],
    tech: ["Python", "FastAPI", "Azure OpenAI", "Docker", "GitHub Actions"],
    accent: "rose",
  },
  {
    role: "Senior Member",
    organisation: "Melkart Junior Entreprise",
    period: "2025 — present",
    location: "ENICarthage",
    summary:
      "A student-run junior enterprise built around real client work and team delivery.",
    points: [
      "Worked with other members on project scoping, client communication and delivery.",
      "Learned to turn an ambiguous brief into tasks a team can actually ship.",
    ],
    tech: ["Project management", "Client communication", "Teamwork"],
    accent: "sage",
  },
  {
    role: "Active Member",
    organisation: "IEEE ENICarthage Student Branch",
    period: "2025 — present",
    location: "ENICarthage",
    summary:
      "Workshops, hackathons and knowledge-sharing inside the IEEE student branch.",
    points: [
      "Took part in technical workshops and team hackathons, including SmartEMS Tunisia.",
      "Recognised as IEEE Member of the Month in April.",
    ],
    tech: ["Hackathons", "Workshops", "Engineering community"],
    accent: "amber",
  },
];

export const certifications = [
  {
    name: "Building LLM Applications with Prompt Engineering",
    issuer: "NVIDIA Deep Learning Institute",
    short: "NVIDIA",
    accent: "sage",
  },
  {
    name: "Generative AI with Diffusion Models",
    issuer: "NVIDIA Deep Learning Institute",
    short: "NVIDIA",
    accent: "sage",
  },
  {
    name: "Machine Learning Specialization",
    issuer: "DeepLearning.AI",
    short: "DeepLearning.AI",
    accent: "rose",
  },
  {
    name: "CCNA 1 & 2",
    issuer: "Cisco Networking Academy",
    short: "Cisco",
    accent: "amber",
  },
];

export const filters = [
  { id: "all", label: "All work" },
  { id: "ai", label: "AI & LLM" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
];
