import { PROJECTS, PROFILE, EXPERIENCE } from "./data";

/**
 * Everything the cinematic page shows. Items that are `null` are facts that are not in the
 * resume yet: the page shows a quiet "—" slot for them instead of inventing anything.
 */
export const ME = {
  first: "Pritesh",
  name: PROFILE.name,
  role: ["Full-stack &", "Software Engineer"] as [string, string],
  portrait: "/images/portrait.webp",
  portraitTransparent: true, 
  email: "" as string, // e.g. "you@domain.com" — shows the copy-email pill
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
  sentence: "Clear scope, clean code and products people actually use.",
  counters: [
    { value: 2, suffix: "+", label: "Years building products" },
    { value: 15, suffix: "+", label: "Projects shipped" },
    { value: 5, suffix: "+", label: "Clients worldwide" },
    { value: null as number | null, suffix: "", label: "CGPA — add yours" },
  ],
};

export const ABOUT = {
  statement: ["I turn ", "messy ideas", " into calm, dependable products."] as const,
  paragraph: PROFILE.about,
  caption: "Pritesh Singh",
  facts: [
    { k: "Based in", v: null as string | null },
    { k: "Studying", v: null as string | null },
    { k: "Batch", v: null as string | null },
    { k: "CGPA", v: null as string | null },
    { k: "Currently", v: "F(x) Data Labs" as string | null },
    { k: "Focus", v: "Full-stack products" as string | null },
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
  ...["Node.js", "Express", "FastAPI", "MongoDB", "PostgreSQL", "Redis", "Mongoose", "Docker"].map((label) => ({ label, tone: 0 as Tone })),
  ...["TypeScript", "React", "Next.js", "Redux", "Tailwind", "Figma"].map((label) => ({ label, tone: 1 as Tone })),
  ...["Git", "GitHub", "AWS", "Nginx", "Vercel", "Stripe", "Postman", "Jira", "Notion", "Railway"].map((label) => ({ label, tone: 2 as Tone })),
];

// Journey: dial runs 2023 → 2027
export const DIAL = { from: 2023, to: 2027 };
const monthFrac = (y: number, m: number) => y + (m - 1) / 12;
export const MILESTONES = [
  { when: monthFrac(2023, 3), period: "Mar 2023 — Dec 2024", title: "Software Engineer", place: "Ecell-SIT", line: EXPERIENCE[2].description, year: "2023" },
  { when: monthFrac(2024, 6), period: "Jun 2024 — Dec 2025", title: "Product & engineering", place: "Infolabz Pvt. Ltd.", line: EXPERIENCE[1].description, year: "2024" },
  { when: monthFrac(2025, 1), period: "Jan 2025 — Present", title: "Leading full-stack", place: "F(x) Data Labs Pvt. Ltd.", line: EXPERIENCE[0].description, year: "2025" },
  { when: 2026.95, period: "What's next", title: "Bigger products, calmer code", place: "Open for freelance projects", line: "Taking on a few new projects. If you have an idea, let's build it.", year: "Next" },
];

export const ACHIEVEMENTS = [
  { value: 15, suffix: "+", caption: "Projects shipped", sub: "Web apps, stores and tools — live today" },
  { value: 5, suffix: "+", caption: "Clients worldwide", sub: "Startups and businesses I've built for" },
  { value: 2, suffix: "+", caption: "Years building", sub: "Full-stack, from first commit to launch" },
];
export const CERTS: { name: string; issuer: string }[] = Array.from({ length: 8 }, () => ({ name: "", issuer: "" })); // fill from resume
