import { PROJECTS, PROFILE, EXPERIENCE } from "./data";

/**
 * Everything the cinematic page shows. Items that are `null` are facts that are not in the
 * resume yet: the page shows a quiet "—" slot for them instead of inventing anything.
 */
export const ME = {
  first: "Pritesh",
  name: PROFILE.name,
  role: ["Full-stack &", "AI Engineer"] as [string, string],
  portrait: "/images/portrait.webp",
  portraitTransparent: true,
  email: "singhpritesh7599@gmail.com" as string, // shows the copy-email pill
  resume: "" as string, // e.g. "/resume.pdf" — adds the Resume links
  github: "https://github.com/singhpriteshh",
  linkedin: "https://www.linkedin.com/in/singhpriteshh/",
  videos: [] as string[], // work screen recordings for the hero ring (mp4 paths)
  quote: ["I build software that is ", "calm to use", " and ", "built to last", "."] as const,
};

export const MENU = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const WHY = {
  title: ["Code that earns ", "real results"] as const,
  sentence: "AI-powered platforms and real-time systems, shipped to production and built to scale.",
  counters: [
    { value: 2, suffix: "+", label: "Years building products" },
    { value: 35, suffix: "", label: "REST APIs in one client platform" },
    { value: 6, suffix: "", label: "AI agents orchestrated in one product" },
    { value: 3, suffix: "", label: "Projects on automated CI/CD" },
  ] as { value: number | null; suffix: string; label: string }[],
};

export const ABOUT = {
  statement: ["I turn ", "messy ideas", " into calm, dependable products."] as const,
  paragraph:
    "I'm a full-stack engineer who builds AI-powered platforms, real-time distributed systems and LLM-integrated apps. Multi-agent architectures, queues and scalable backends with FastAPI, React, PostgreSQL, Redis and AWS — and I'm going deeper into agentic workflows and autonomous AI systems.",
  caption: "Priteshkumar Singh",
  facts: [
    { k: "Currently", v: "Full Stack Engineer, Fxis.ai" as string | null },
    { k: "Education", v: "B.E. Computer Engineering (GTU)" as string | null },
    { k: "Batch", v: "2025" as string | null },
    { k: "Focus", v: "Agentic AI & backend systems" as string | null },
    { k: "Core stack", v: "FastAPI · React · PostgreSQL" as string | null },
    { k: "Ships with", v: "Docker · AWS · GitHub Actions" as string | null },
  ],
};

export type Film = (typeof PROJECTS)[number];
export const FILMS = PROJECTS;

const repo = (n: string) => `https://github.com/singhpriteshh/${n}`;
export const CORE = [
  { key: "art", kind: "E-commerce · MERN", name: "Artworld", hook: "An online art store that sells while you sleep.", repo: repo("artworld"), stack: ["React", "Redux", "Node.js", "MongoDB", "Razorpay"], tabs: ["Artworld"] },
  { key: "photo", kind: "Photo gallery · Face search", name: "Shaadi Gallery", hook: "Every guest finds their own photos in seconds.", repo: repo("shaadi-gallery"), stack: ["Next.js", "TypeScript", "Framer Motion", "Face recognition"], tabs: ["Shaadi Gallery"] },
  { key: "visit", kind: "Client work · Field service", name: "Service Visit Manager", hook: "From site visit to signed PDF report in one flow.", repo: repo("stanley"), stack: ["React", "Redux", "Node.js", "MongoDB", "Docker"], tabs: ["Service Visits"] },
].map((c) => {
  const p = PROJECTS.find((x) => x.title.toLowerCase().startsWith(c.name.toLowerCase().split(" ")[0]))!;
  return { ...c, problem: p.problem, built: p.solution, result: p.highlights.join(" · ") };
});

export type Tone = 0 | 1 | 2; // 0 black, 1 blue, 2 white
export const SKILLS: { label: string; tone: Tone }[] = [
  ...["FastAPI", "Node.js", "Express", "PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLAlchemy", "WebSockets", "Docker"].map((label) => ({ label, tone: 0 as Tone })),
  ...["React", "TypeScript", "JavaScript", "Next.js", "Redux", "React Native", "Tailwind", "Bootstrap"].map((label) => ({ label, tone: 1 as Tone })),
  ...["Git", "GitHub", "CI/CD", "AWS", "Nginx", "Linux", "Postman", "Vercel", "JWT", "OAuth", "Stripe"].map((label) => ({ label, tone: 2 as Tone })),
];

// Journey: dial runs 2021 → 2027
export const DIAL = { from: 2021, to: 2027 };
const monthFrac = (y: number, m: number) => y + (m - 1) / 12;
export const MILESTONES = [
  { when: monthFrac(2021, 10), period: "Oct 2021 — Apr 2025", title: "B.E. Computer Engineering", place: "Saffrony Institute of Technology (GTU)", line: "Bachelor of Engineering in Computer Engineering, where the full-stack habit started.", year: "2021" },
  { when: monthFrac(2025, 1), period: "Jan 2025 — Present", title: "Full Stack Engineer", place: "Fxis.ai", line: "Agentic AI platform with queued multi-worker orchestration, real-time brand tracking, and CI/CD that cut releases from ~45 minutes to under 10.", year: "2025" },
  { when: monthFrac(2025, 12), period: "Dec 2025 — Present", title: "We Create Wonders (WCW)", place: "Client platform", line: "50+ data models, 35 REST APIs and a 17-stage review workflow, with real-time chat and 9 role-based dashboards.", year: "2025" },
  { when: 2026.95, period: "What's next", title: "Backend-heavy, AI-first", place: "Agentic workflows and autonomous systems", line: "Going deeper into agentic AI, and taking on a few new projects. If you have an idea, let's build it.", year: "Next" },
];

export const ACHIEVEMENTS = [
  { prefix: "", value: 50, suffix: "+", caption: "Data models", sub: "One client platform: WCW, with 35 REST APIs" },
  { prefix: "", value: 6, suffix: "", caption: "AI agents, one platform", sub: "Async queues, retries and health monitoring" },
  { prefix: "<", value: 10, suffix: "m", caption: "Deploy time, down from ~45 min", sub: "GitHub Actions CI/CD across 3 production projects" },
  { prefix: "", value: 9, suffix: "", caption: "Role-based dashboards", sub: "JWT, Google OAuth 2.0 and granular RBAC" },
  { prefix: "", value: 17, suffix: "", caption: "Stage review workflow", sub: "Participants, reviewers and admins in sync" },
  { prefix: "", value: 15, suffix: "+", caption: "Notification event types", sub: "Desktop, browser and Chrome extension" },
];

// Register shown beside the numbers: the paper trail (education)
export const REGISTER = { title: "Education", rows: [
  { name: "B.E. Computer Engineering", issuer: "Saffrony Institute (GTU) · 2021–25" },
  { name: "Higher Secondary (XII)", issuer: "Shiv Hari English Medium School · 2020–21" },
  { name: "Senior Secondary (X)", issuer: "Shiv Hari English Medium School · 2018–19" },
] };
