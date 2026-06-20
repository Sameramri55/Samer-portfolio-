// Real content sourced from Samer Amri's GitHub + LinkedIn + portfolio.
// Edit any field here and it flows through the whole site.

export const profile = {
  name: "Samer Amri",
  role: "Full-Stack Developer",
  tagline: "I build and ship real products.",
  location: "Biskra, Algeria",
  blurb:
    "Full-stack developer focused on Laravel and the modern PHP ecosystem, with a Master's in IAGE from the University of Mohamed Khider Biskra. I like turning real-world problems into deployed, working software — from academic publishing platforms to real-time chat.",
  email: "sameramri55@gmail.com",
  links: {
    github: "https://github.com/Sameramri55",
    linkedin: "https://www.linkedin.com/in/samer-amri-1b1510225/",
    oldSite: "https://samer-portfolio-six.vercel.app/",
  },
};

export const stats = [
  { value: "18+", label: "Repositories shipped" },
  { value: "3", label: "Live deployed apps" },
  { value: "M.Sc", label: "IAGE, UMKB" },
];

// Honest stack — what actually shows up in the repos.
export const stack = [
  { group: "Backend", items: ["Laravel", "PHP", "REST APIs", "Laravel Passport / Sanctum", "Eloquent ORM"] },
  { group: "Frontend", items: ["React", "Vue", "Blade", "Tailwind", "Inertia.js"] },
  { group: "Realtime & Data", items: ["Laravel Reverb", "WebSockets", "MySQL", "Redis"] },
  { group: "Tooling", items: ["Git", "Docker", "Vite", "Vercel", "Fly.io"] },
];

export const projects = [
  {
    id: "elmofakir",
    index: "01",
    title: "El Mofakir",
    kind: "Academic Journal Platform",
    year: "2024",
    summary:
      "A full academic publishing system: scholarly article management, volumes & issues, role-based access for editors and researchers, multilingual Arabic/English content, PDF management and a complete REST API.",
    tech: ["Laravel", "Passport OAuth2", "Vue", "MySQL", "WebSockets"],
    accent: "var(--teal)",
    live: "https://elmofakir.vercel.app",
    repo: "https://github.com/Sameramri55/ElMofakir",
    featured: true,
  },
  {
    id: "chat",
    index: "02",
    title: "Chat System",
    kind: "Realtime Messaging",
    year: "2025",
    summary:
      "A real-time chat app built to explore event-driven architecture — Laravel Reverb for WebSocket broadcasting, React + Inertia front end, online presence, file sharing and live message delivery.",
    tech: ["Laravel Reverb", "React", "Inertia", "Tailwind", "Sanctum"],
    accent: "var(--violet)",
    repo: "https://github.com/Sameramri55/Chat-System",
    featured: true,
  },
  {
    id: "bloggi",
    index: "03",
    title: "Bloggi",
    kind: "Blogging Platform",
    year: "2024",
    summary:
      "A flexible multi-author blogging platform with hierarchical categories, nested comments and moderation, role-based access control, SEO-friendly slugs and a full admin panel.",
    tech: ["Laravel", "Blade", "MySQL", "Redis"],
    accent: "var(--magenta)",
    repo: "https://github.com/Sameramri55/Bloggi",
    featured: false,
  },
  {
    id: "laravel-projects",
    index: "04",
    title: "Laravel Projects",
    kind: "Collection — 81 commits",
    year: "2024",
    summary:
      "An evolving monorepo of Laravel builds — e-commerce, CMS and journal work — where most of the day-to-day iteration and experimentation lives.",
    tech: ["Laravel", "PHP", "Blade"],
    accent: "var(--amber)",
    repo: "https://github.com/Sameramri55/Laravel-Projects",
    featured: false,
  },
];

export const journey = [
  { when: "2024", what: "Master's in IAGE", where: "University of Mohamed Khider, Biskra" },
  { when: "2024", what: "Shipped El Mofakir", where: "Academic journal platform, deployed" },
  { when: "2025", what: "Built Chat System", where: "Realtime messaging with Laravel Reverb" },
  { when: "Now", what: "Open to junior full-stack roles", where: "Laravel · React · remote-friendly" },
];
