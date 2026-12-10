// Everything on the site comes from this file. To add a project, add one entry to PROJECTS.

export const ME = {
  name: "Udhayveer Singh",
  short: "Udhayveer",
  initials: "US",
  role: "Automation developer · AI evaluation",
  location: "Mohali, Punjab, India",
  intro:
    "I build automations, bots and the web apps around them, turning slow manual work into systems that run themselves. I also evaluate and train AI models.",
  email: "udhayveer033@gmail.com",
  github: "https://github.com/UDHAY8055",
  linkedin: "https://www.linkedin.com/in/udhayveersingh-",
  openTo: "Open to full-time roles: automation engineering, forward deployed and AI roles.",
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  status: "Live" | "In progress";
  live?: string;
  code?: string; // leave out while the repo is private
  image?: string;
  stack: string[];
  stats: { value: string; label: string }[];
  summary: string;
  problem: string;
  solution: string;
  features: { title: string; text: string }[];
  engineering: { title: string; text: string }[];
  learned: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "fillmyroom",
    name: "FillMyRoom",
    tagline: "Tonight's empty rooms at up to half price, for travellers arriving late.",
    year: "2026",
    status: "Live",
    live: "https://fillmyroom.vercel.app",
    image: "https://fillmyroom.vercel.app/opengraph-image",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Leaflet", "Vercel"],
    stats: [
      { value: "413", label: "places covered" },
      { value: "228", label: "districts mapped" },
      { value: "840", label: "sample stays" },
      { value: "2", label: "booking flows" },
    ],
    summary:
      "An Airbnb-style booking platform for North India where owners post rooms that are still empty tonight at a discount, and late-arriving travellers book them and pay at the property. It also handles planned stays for future dates.",
    problem:
      "Every night, homestays and guest houses in places like Manali, Rishikesh and Shimla stay empty while travellers arriving after dark struggle to find a bed. Owners lose the night's income, and big booking apps aren't built for last-minute, late-night arrivals.",
    solution:
      "An owner-first marketplace: owners post tonight's vacant rooms at up to half price with their latest check-in time, travellers search by place and book in a minute, and the owner confirms by phone. Guests pay at the property, so there's no payment friction for small hosts.",
    features: [
      {
        title: "Airbnb-style search",
        text: "Where / When / Who search with illustrated destination tiles, a Nearby option using the browser's location, recent searches, and a Tonight or Dates switch.",
      },
      {
        title: "Map with price pins",
        text: "Results show a list beside a live map with price pins that highlight as you hover over listings. On phones a Show map button switches views.",
      },
      {
        title: "Two booking flows",
        text: "Instant tonight bookings at the discounted price, and request-to-book for future dates that the owner accepts or declines. Booked and blocked nights are crossed out in the calendar.",
      },
      {
        title: "Host dashboard",
        text: "One inbox for waiting requests across all of a host's places, a switcher for owners with many properties, tonight's deal, blocked dates, photos and an exact map pin.",
      },
      {
        title: "All of North India",
        text: "Every current district of 10 states and territories, each with its main towns and well-known spots, plus a destinations directory and SEO pages for each place.",
      },
      {
        title: "Reviews and trust",
        text: "Only guests with a confirmed booking can review, once per booking. Owner phone numbers stay private until a booking is confirmed.",
      },
    ],
    engineering: [
      {
        title: "Security in the database",
        text: "Row-level security on every table. Guest actions go through narrow Postgres functions keyed by private booking IDs, and triggers set prices and statuses on the server so the browser can't tamper with them.",
      },
      {
        title: "The after-midnight rule",
        text: "A booking at 2 AM belongs to the previous night. Date logic treats nights as ending at 6 AM, and checks for overlapping stays before an owner can accept.",
      },
      {
        title: "Scheduled jobs",
        text: "A pg_cron job runs every morning to roll sample deals forward and clean up old ones. Owner email alerts run through a database trigger, pg_net and an Edge Function.",
      },
      {
        title: "Fast, light maps",
        text: "Leaflet loads from a CDN only on pages that need a map. Listings without an exact pin get a stable spot near their town, so the map never jumps around.",
      },
    ],
    learned: [
      "Designing a database where the server, not the browser, decides prices and statuses.",
      "Handling time zones and 'night of' logic for a business that runs after midnight.",
      "Shipping in small steps: every change built and tested on a preview before going live.",
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Advanced AI Data Trainer",
    org: "Invisible Technologies",
    when: "Mar 2025 – present",
    points: [
      "Evaluate and improve responses of a Google Gemini model against detailed quality guidelines.",
      "Earlier stint (Apr – Jun 2024) on an Amazon AI project.",
    ],
  },
  {
    role: "Video Annotator",
    org: "Turing",
    when: "Aug – Oct 2025",
    points: ["Labelled and reviewed video data used to train AI models."],
  },
  {
    role: "AI Trainer",
    org: "Alignerr",
    when: "Aug 2024 – Mar 2025",
    points: ["Wrote, rated and corrected model outputs to help train large language models."],
  },
  {
    role: "AI Evaluation (pilot)",
    org: "Mercor",
    when: "1-month pilot",
    points: ["Short pilot project evaluating AI model outputs."],
  },
];

export const EDUCATION = [
  {
    title: "AI/ML programme (credit-linked)",
    org: "IIT Guwahati",
    when: "2025 – 2026",
  },
  {
    title: "M.Sc. Chemistry (Organic)",
    org: "Chandigarh University",
    when: "2024 – 2026",
  },
  {
    title: "B.E. Computer Science & Engineering",
    org: "Chandigarh University",
    when: "2020 – 2024",
  },
];

export const SKILLS = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { group: "Backend & data", items: ["PostgreSQL", "Supabase", "SQL functions & triggers", "Row-level security", "REST APIs"] },
  { group: "Automation", items: ["Scheduled jobs (cron)", "Webhooks", "Database triggers", "Email & WhatsApp alerts", "Edge functions"] },
  { group: "Tools & cloud", items: ["Git & GitHub", "Vercel", "Leaflet maps"] },
  { group: "AI", items: ["LLM evaluation", "RLHF data", "Prompt & response rating", "Data annotation", "Python & ML basics"] },
];
