import { PROFILE, PROJECTS } from "./data";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = `${PROFILE.name} — Freelance Full-Stack Developer`;
export const DESCRIPTION =
  "Freelance full-stack developer building fast, reliable web apps, e-commerce sites, APIs and AI-powered products for startups and businesses. See my work and start a project.";
export const KEYWORDS = [
  "freelance full-stack developer", "freelance web developer", "hire Next.js developer", "React developer for hire",
  "Node.js developer", "e-commerce website developer", "web application development", "AI chatbot development", "Pritesh Singh",
];

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      jobTitle: "Freelance Full-Stack Developer",
      url: SITE_URL,
      image: `${SITE_URL}/images/profile.jpg`,
      sameAs: PROFILE.socials.map((s) => s.href),
      knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "E-commerce", "AI integration"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: `${PROFILE.name} — Web & Mobile Development`,
      url: SITE_URL,
      description: DESCRIPTION,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: "Worldwide",
      serviceType: ["Web application development", "E-commerce development", "API and backend development", "AI feature integration"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Selected projects",
      itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, description: p.blurb })),
    },
  ],
};
