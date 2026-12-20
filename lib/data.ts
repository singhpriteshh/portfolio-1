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
    blurb: "Daily brand visibility tracking across ChatGPT, Gemini, Perplexity, Grok and Google.",
    problem: "People now ask AI assistants for recommendations, but brands had no way to see how, or whether, they show up in those answers.",
    solution: "A multi-tenant platform with a distributed monitoring system that automates daily brand-visibility checks across AI platforms and turns them into KPI dashboards.",
    highlights: ["Selenium + Redis Queue workers, Dockerised, country-based routing", "GPT-4 competitor extraction, sentiment and ranking detection", "CI/CD with GitHub Actions and AWS ECR"],
    stack: ["FastAPI", "React 19", "PostgreSQL", "Redis", "Docker"],
    href: "http://98.94.150.104:3000/",
    image: "/projects/geo-brand-tracker.webp",
    cover: "",
    from: "#FF4D00",
    to: "#7a1d00",
  },
  {
    title: "Agent",
    type: "AI product · Web app",
    blurb: "LLM-powered agentic platform with queued, multi-worker orchestration.",
    problem: "Teams wanted AI workflows that keep running reliably at scale instead of juggling external tools.",
    solution: "An LLM-powered agentic platform with a robust queuing mechanism and multi-worker architecture for fault-tolerant task distribution.",
    highlights: ["Queue + multi-worker orchestration of AI workflows", "Fault-tolerant task distribution", "Live in production at agent.fxis.ai"],
    stack: ["FastAPI", "React", "Redis", "PostgreSQL"],
    href: "https://agent.fxis.ai/",
    image: "/projects/agent.webp",
    cover: "",
    from: "#C5FF41",
    to: "#2f4a00",
  },
  {
    title: "We Create Wonders (WCW)",
    type: "Client work · Web platform",
    blurb: "World record management platform with real-time events, chat and 9 role dashboards.",
    problem: "Running world-record attempts meant coordinating participants, reviewers and admins across many manual steps.",
    solution: "A full-stack platform with a 17-stage application review workflow, real-time event tracking, live chat and multi-role admin controls.",
    highlights: ["50+ data models and 35 REST APIs", "JWT, Google OAuth 2.0 and RBAC across 9 dashboards", "Stripe, PayPal, AWS S3, Shippo and Mailgun integrated"],
    stack: ["FastAPI", "React 18", "PostgreSQL", "Redis", "WebSockets"],
    href: "",
    image: "/projects/we-create-wonders.webp",
    cover: "",
    from: "#F43F5E",
    to: "#3b0a18",
  },
  {
    title: "AI Messaging Platform",
    type: "AI product · Multi-agent",
    blurb: "Organisational messaging platform orchestrating 6 specialised AI agents.",
    problem: "Teams needed AI help inside their conversations, with context-aware answers and reliable behaviour at scale.",
    solution: "A microservices messaging platform where six AI agents work through async queues with retries and health monitoring, backed by RAG-powered search.",
    highlights: ["Azure OpenAI, LangChain and Weaviate for RAG search", "WebSockets, Redis Pub/Sub and Streams for live messaging", "Notifications across desktop and browser, 15+ event types"],
    stack: ["FastAPI", "PostgreSQL", "Redis", "RabbitMQ", "Weaviate", "React 19"],
    href: "",
    image: "/projects/ai-messaging-platform.webp",
    cover: "",
    from: "#38BDF8",
    to: "#0c2a44",
  },
  {
    title: "BGfit.in",
    type: "E-commerce",
    blurb: "Full-stack e-commerce platform with Razorpay payments.",
    problem: "A clothing brand needed its own online store to sell directly to customers instead of relying on marketplaces.",
    solution: "A complete storefront for the brand with product browsing, cart and online payments, designed to look right on any device.",
    highlights: ["Branded storefront for a clothing label", "Online checkout and payments", "Responsive on mobile and desktop"],
    stack: ["React 19", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
    href: "https://Bgfit.in/",
    image: "/projects/bgfit-in.webp",
    cover: "",
    from: "#6C63FF",
    to: "#1b1850",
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
    image: "/projects/service-visit-manager.webp",
    cover: "",
    from: "#2DD4BF",
    to: "#053b36",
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
    image: "/projects/artworld.webp",
    cover: "",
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
    image: "",
    cover: "/projects/shaadi-gallery-cover.webp",
    from: "#FF6FAE",
    to: "#4a1030",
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
