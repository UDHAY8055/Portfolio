// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change everything on the site.
//  Lines marked  // CHECK  are wording Claude wrote from your old site; adjust freely.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  // The domain you buy, without "https://" or "www". Projects that set `subdomain`
  // instead of `url` open at https://<subdomain>.<domain>.
  domain: "udhayveer.dev", // placeholder until you buy the domain

  name: "Udhayveer",
  fullName: "Udhayveer Singh",
  role: "Automation developer",
  roleLine2: "& AI evaluation",
  location: "Mohali, Punjab, India",
  tagline:
    "I build automations, bots and the web apps around them, turning slow manual work into systems that run themselves. I also evaluate and train AI models.",

  // Hero: leave heroImage empty ("") to show the live 3D avatar built from AVATAR below.
  // To use a picture instead, set its path (transparent PNG/WebP works best).
  heroImage: "assets/avatar-base.webp", // your avatar, background removed, irises painted out (see heroEyes)
  // Irises drawn on top so the eyes can follow the cursor. Positions are in avatar-base.webp pixels.
  // To use a plain picture instead, set heroImage to it and heroEyes to null.
  heroEyes: {"w": 900, "h": 825, "eyes": [{"src": "assets/avatar-iris-0.png", "x": 356.1, "y": 303.9, "w": 41, "h": 41, "cx": 373.5, "cy": 323.6, "rx": 36.0, "ry": 13.3}, {"src": "assets/avatar-iris-1.png", "x": 495.2, "y": 302.7, "w": 42, "h": 41, "cx": 517.3, "cy": 322.4, "rx": 37.1, "ry": 13.3}]},
  resume: "", // add your CV as assets/resume.pdf and put that path here to show the Download CV button

  email: "udhayveer033@gmail.com",
  phone: "",
  github: "https://github.com/UDHAY8055",
  linkedin: "https://www.linkedin.com/in/udhayveersingh-",
};

// Colours of the 3D avatar
export const AVATAR = {
  skin: "#e2a983",
  hair: "#1c1411",
  beard: "#2c1f19",
  eyes: "#4a2e1c",
  lips: "#9a4a42",
  glasses: "#5f77a8",
  shirt: "#1b2c5c",
  earring: false,
};

// Big numbers in the hero, right-hand column
export const STATS = [
  { value: "4", suffix: "", label: "AI teams I've trained models for" }, // CHECK
  { value: "413", suffix: "", label: "Places covered by FillMyRoom" },
  { value: "2", suffix: "+yrs", label: "Evaluating and training AI" }, // CHECK
];

// Scrolling strip at the bottom of the hero
export const MARQUEE = ["Automation", "Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Cron jobs", "Webhooks", "Edge functions", "LLM evaluation", "RLHF"];

export const ABOUT = {
  headline: ["Slow manual work.", "Turned into systems."], // CHECK
  paragraphs: [
    "I build automations, bots and the web apps around them, turning slow manual work into systems that run themselves. I also evaluate and train AI models for teams working with Google Gemini and Amazon.",
    "Open to full-time roles: automation engineering, forward deployed and AI roles.",
  ],
};

export const SKILLS = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  "Backend & data": ["PostgreSQL", "Supabase", "SQL functions & triggers", "Row-level security", "REST APIs"],
  Automation: ["Scheduled jobs (cron)", "Webhooks", "Database triggers", "Email & WhatsApp alerts", "Edge functions"],
  "Tools & cloud": ["Git & GitHub", "Vercel", "Leaflet maps"],
  AI: ["LLM evaluation", "RLHF data", "Prompt & response rating", "Data annotation", "Python & ML basics"],
};

// Each project opens at its `url`, or at https://<subdomain>.<SITE.domain> if you set `subdomain` instead.
// `category` drives the filter tabs. `image` is an optional screenshot.
export const PROJECTS = [
  {
    title: "FillMyRoom",
    url: "https://fillmyroom.vercel.app", // later: subdomain: "fillmyroom"
    image: "https://fillmyroom.vercel.app/opengraph-image",
    category: "Web app",
    year: "2026",
    description:
      "Tonight's empty rooms at up to half price, for travellers arriving late. An Airbnb-style booking platform for North India with a live price map, two booking flows and a host dashboard.",
    tags: ["Next.js", "Supabase", "PostgreSQL", "pg_cron", "Leaflet", "Vercel"],
  },
];

export const PROCESS = [
  { title: "Understand", text: "Find the slow, manual work and what it costs in time and money." },
  { title: "Design", text: "Map the flow and the data, then agree on the smallest useful version." },
  { title: "Build", text: "Ship in small, tested pieces, with the rules enforced on the server." },
  { title: "Launch", text: "Deploy, schedule the jobs, add alerts, and keep improving." },
];

export const EXPERIENCE = [
  { when: "Mar 2025 — Now", title: "Advanced AI Data Trainer", org: "Invisible Technologies", text: "Evaluate and improve responses of a Google Gemini model against detailed quality guidelines. Earlier stint (Apr – Jun 2024) on an Amazon AI project." },
  { when: "Aug — Oct 2025", title: "Video Annotator", org: "Turing", text: "Labelled and reviewed video data used to train AI models." },
  { when: "Aug 2024 — Mar 2025", title: "AI Trainer", org: "Alignerr", text: "Wrote, rated and corrected model outputs to help train large language models." },
  { when: "1-month pilot", title: "AI Evaluation (pilot)", org: "Mercor", text: "Short pilot project evaluating AI model outputs." },
  { when: "2025 — 2026", title: "AI/ML programme (credit-linked)", org: "IIT Guwahati", text: "Credit-linked programme in artificial intelligence and machine learning." },
  { when: "2024 — 2026", title: "M.Sc. Chemistry (Organic)", org: "Chandigarh University", text: "Master's degree in organic chemistry." },
  { when: "2020 — 2024", title: "B.E. Computer Science & Engineering", org: "Chandigarh University", text: "Bachelor's degree in computer science and engineering." },
];
