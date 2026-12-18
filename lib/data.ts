export const PROFILE = {
  name: "Pritesh Singh",
  role: "Software Engineer",
  tagline:
    "I'm a freelance full-stack developer. I help startups and businesses turn an idea into a fast, reliable web or mobile product — from design to launch and beyond.",
  about:
    "I'm Pritesh, a full-stack engineer who leads a development team and takes on freelance projects. When you work with me you talk directly to the person building your product — I care about clear communication, clean design and code that holds up after launch.",
  socials: [
    { name: "GitHub", href: "https://github.com/singhpriteshh" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/singhpriteshh/" },
    { name: "Twitter", href: "https://twitter.com/singhpriteshh" },
    { name: "Instagram", href: "https://www.instagram.com/singhpriteshh" },
  ],
};

export const STATS = [
  { value: 2, suffix: "+", label: "Years experience" },
  { value: 15, suffix: "+", label: "Projects shipped" },
  { value: 5, suffix: "+", label: "Worldwide clients" },
];

export const EXPERIENCE = [
  {
    company: "F(x) Data Labs Pvt. Ltd.",
    period: "Jan 2025 — Present",
    description:
      "Leading the full-stack team building user-centric mobile and web applications, improving the experience and driving engagement.",
  },
  {
    company: "Infolabz Pvt. Ltd.",
    period: "Jun 2024 — Dec 2025",
    description:
      "Shaped design and product strategy for new product lines, working closely with engineers and product managers.",
  },
  {
    company: "Ecell-SIT",
    period: "Mar 2023 — Dec 2024",
    description:
      "Software Engineer building and maintaining applications for the college community.",
  },
];

export const PROJECTS = [
  {
    title: "GEO Brand Tracker",
    type: "SaaS · Analytics",
    blurb: "Brand tracking across every major AI platform.",
    problem: "People now ask AI assistants for recommendations, but brands had no way to see how — or whether — they show up in those answers.",
    solution: "A web app that tracks a brand's presence across the major AI platforms in one place, so teams can monitor visibility and act on it.",
    highlights: ["Brand visibility across multiple AI platforms", "Single dashboard instead of manual checking", "Built for teams to monitor over time"],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    href: "http://98.94.150.104:3000/",
    from: "#FF4D00",
    to: "#7a1d00",
  },
  {
    title: "Agent",
    type: "AI product · Web app",
    blurb: "Chat application with deep AI integration.",
    problem: "Teams wanted a simple, fast way to talk to AI inside their own product instead of juggling external tools.",
    solution: "A chat application with AI built in, focused on a clean, responsive conversation experience.",
    highlights: ["AI-powered chat interface", "Fast, responsive conversations", "Production deployed and live"],
    stack: ["React", "Node.js", "TypeScript", "Redis"],
    href: "https://agent.fxis.ai/",
    from: "#C5FF41",
    to: "#2f4a00",
  },
  {
    title: "BGfit.in",
    type: "E-commerce",
    blurb: "E-commerce storefront for a clothing brand.",
    problem: "A clothing brand needed its own online store to sell directly to customers instead of relying on marketplaces.",
    solution: "A complete storefront for the brand with product browsing, cart and online payments, designed to look right on any device.",
    highlights: ["Branded storefront for a clothing label", "Online checkout and payments", "Responsive on mobile and desktop"],
    stack: ["React", "Node.js", "MongoDB", "Stripe"],
    href: "https://Bgfit.in/",
    from: "#6C63FF",
    to: "#1b1850",
  },
  {
    title: "Report Generator",
    type: "Internal tool",
    blurb: "Automated reports for company visits by field teams.",
    problem: "Field teams visiting companies were writing up visit reports by hand — slow and inconsistent.",
    solution: "A tool where the team records a visit and a clean, consistent report is generated for them automatically.",
    highlights: ["Replaces manual report writing", "Consistent, shareable reports", "Used by a real field team"],
    stack: ["FastAPI", "PostgreSQL", "React"],
    href: "https://report.fxis.ai/",
    from: "#00C2FF",
    to: "#003a4d",
  },
  {
    title: "Artworld",
    type: "E-commerce · MERN",
    blurb: "Full-stack online store for art, with payments and an admin panel.",
    problem: "Selling art online needs more than a product list — customers need accounts, a smooth cart and secure payment, and the owner needs to manage it all.",
    solution: "A full-stack store where customers can browse and filter products, sign in, add to cart, pay online with Razorpay and view past orders, plus an admin panel to manage products and orders.",
    highlights: ["User accounts, cart and order history", "Razorpay online payments", "Admin panel for products and orders"],
    stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "Razorpay"],
    href: "https://artworld-1.onrender.com",
    from: "#F5B700",
    to: "#5c3a00",
  },
  {
    title: "Shaadi Gallery",
    type: "Photo gallery · AI search",
    blurb: "Wedding photo gallery where guests can find their own photos.",
    problem: "After a big event, guests have hundreds of photos to scroll through just to find the few they appear in.",
    solution: "A fast, event-based gallery with a lightbox and a \"find my photos\" feature that uses face matching, so each guest can see their own pictures in seconds.",
    highlights: ["Event-wise galleries with a smooth lightbox", "Face-matching \"Find me\" photo search", "Live and in use"],
    stack: ["Next.js", "TypeScript", "Framer Motion", "Face recognition"],
    href: "https://shaadi-gallery.vercel.app",
    from: "#FF6FAE",
    to: "#4a1030",
  },
  {
    title: "Service Visit Manager",
    type: "Client work · Field service",
    blurb: "Secure web app for a service company to log customer site visits and produce PDF reports.",
    problem: "A field-service team was tracking customer visits, equipment details and the work done on site in scattered notes — hard to search and slow to turn into a report for the customer.",
    solution: "A full-stack app where staff log in, record each visit (customer, equipment, part and order numbers, planned vs. performed activity, status), then browse the records and export a professional PDF report with a signature.",
    highlights: ["Secure login with email-based password reset", "Structured visit records, searchable and filterable", "One-click PDF reports with signature and rich-text notes"],
    stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "Docker"],
    href: "",
    from: "#2DD4BF",
    to: "#053b36",
  },
];

export const SERVICES = [
  { n: "01", title: "Web applications", desc: "Dashboards, SaaS products and internal tools — fast, secure and built to scale with your users.", tags: ["Next.js", "React", "TypeScript"] },
  { n: "02", title: "Websites & e-commerce", desc: "Brand sites and online stores that load quickly, look great on every device and are ready to take payments.", tags: ["Next.js", "Stripe", "SEO"] },
  { n: "03", title: "APIs & backends", desc: "Reliable server-side systems, databases and integrations that power your product behind the scenes.", tags: ["Node.js", "FastAPI", "PostgreSQL"] },
  { n: "04", title: "AI-powered features", desc: "Add chat, automation and AI assistants to your product — from prototype to production.", tags: ["LLM APIs", "Automation", "Chat"] },
];

export const PROCESS = [
  { n: "01", title: "Discover", desc: "We talk through your goals, users and budget. You get a clear scope, timeline and price before anything starts." },
  { n: "02", title: "Design", desc: "I map out the flow and the look in Figma, so you can see and approve it before I build." },
  { n: "03", title: "Build", desc: "I develop in short cycles and share working builds regularly, so you always know where things stand." },
  { n: "04", title: "Launch & support", desc: "I deploy it, hand over everything you need, and stay on hand for fixes and improvements." },
];

export const SKILLS_ROW_1 = [
  "TypeScript", "React", "Next.js", "Node.js", "Express", "FastAPI", "MongoDB", "PostgreSQL", "Redis", "Mongoose",
];
export const SKILLS_ROW_2 = [
  "Git", "GitHub Actions", "Docker", "AWS", "Nginx", "Vercel", "Railway", "Stripe", "Figma", "Postman", "Jira", "Notion",
];

export const NAV = [
  { label: "Services", href: "#services", mobile: false },
  { label: "Work", href: "#work", mobile: true },
  { label: "Process", href: "#process", mobile: false },
  { label: "About", href: "#about", mobile: false },
  { label: "Experience", href: "#experience", mobile: false },
  { label: "Contact", href: "#contact", mobile: true },
];
