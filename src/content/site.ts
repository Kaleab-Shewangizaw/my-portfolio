// Single source of truth for everything the site says.
// Edit copy here; no component needs to change.

export const site = {
  name: "Kaleab Shewangizaw",
  first: "Kaleab",
  alias: "Kal_X",
  url: "https://me.kalx.dev",
  role: "Software Engineer",
  location: "Addis Ababa, Ethiopia",
  city: "Addis Ababa",
  timezone: "Africa/Addis_Ababa",
  email: "kaleab.stk@gmail.com",
  github: "Kaleab-Shewangizaw",
  cv: "/kaleab-shewangizaw-cv.pdf",
  startedCoding: 2022,
  current: "CTO at Pazimo",
  intro: "I build web and mobile products end to end, from the first design to the servers they run on. I'm the CTO of Pazimo, an event ticketing company in Addis Ababa.",
  socials: [
    { label: "GitHub", href: "https://github.com/Kaleab-Shewangizaw", handle: "Kaleab-Shewangizaw" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kal-x", handle: "in/kal-x" },
    { label: "X", href: "https://x.com/Kal_abX", handle: "@Kal_abX" },
    { label: "Telegram", href: "https://t.me/kal_abX", handle: "@kal_abX" },
  ],
} as const;

export type Project = {
  slug: string;
  name: string;
  year: string;
  platform: "web" | "mobile" | "tool";
  kind: string;
  role: string;
  summary: string;
  stack: string[];
  links: { live?: string; liveLabel?: string; code?: string; playStore?: string; appStore?: string };
  highlights: string[];
  story: { heading: string; body: string }[];
  featured?: boolean;
  /** When the work happened, e.g. "Nov 2025 — now". Shown on the case study. */
  period?: string;
  /** Features grouped by area. Shown on the case study in place of highlights. */
  features?: { group: string; items: string[] }[];
};

/** Just enough of a project to link to it (terminal, command palette). */
export type ProjectLink = Pick<Project, "slug" | "name" | "kind">;

// Built-in projects. The admin (/admin/projects) can add more, edit these,
// hide them or reorder them; see lib/projects.ts.
export const projects: Project[] = [
  {
    slug: "pazimo",
    name: "Pazimo",
    year: "2025",
    period: "Nov 2025 — now",
    platform: "web",
    kind: "Ticketing platform: website, dashboards and API",
    role: "CTO and sole engineer",
    featured: true,
    summary:
      "An Ethiopian platform for event tickets, cinema bookings, invitations and RSVPs, with over 11K users and more than 35K tickets sold for 180+ events. I run all of its engineering: the public website, the organizer, cinema and admin dashboards, the API behind them, and the server they run on.",
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO", "Nginx", "PM2"],
    links: { live: "https://pazimo.com", liveLabel: "pazimo.com" },
    highlights: [],
    story: [
      {
        heading: "Scale",
        body: "As of December 2026, over 11K people have signed up to Pazimo, and more than 35K tickets have been sold for 180+ events.",
      },
      {
        heading: "My role",
        body: "I joined Pazimo in November 2025 and took over an existing codebase. Since then I've been its only engineer, with close to 900 commits across the website, the API and the database. I also deploy it and look after the production server.",
      },
      {
        heading: "How I work on it",
        body: "I keep a written plan in the repository, measure before I optimise, and check money figures against the database rather than trusting a dashboard. When I rebuilt how Pazimo records money, the new ledger reproduced the audited commission figures to the cent before I switched anything over to it.",
      },
    ],
    features: [
      {
        group: "Tickets and check-in",
        items: [
          "Ticket types with wave pricing, sold in Ethiopian birr or US dollars",
          "QR tickets checked at the door, drawn on demand instead of stored in the database",
          "Usher accounts that can only scan the events they've been given a code for",
          "Check-in that can't let a group ticket in twice when two scanners race",
          "Ticket sales export to Excel for organizers",
        ],
      },
      {
        group: "Cinema",
        items: [
          "Cinemas manage their own halls, films and showtimes, with conflict checks that leave cleaning time between screenings",
          "Seat maps that decide seat allocation, with unpaid holds released so seats don't stay locked",
          "Online booking with snacks in the same checkout, plus a box office and concessions counter run by the cinema's own cashiers",
          "Film pages with trailers and the cinema's own branding",
        ],
      },
      {
        group: "Drinks at events and venues",
        items: [
          "Drinks and snacks sold at events and venues, each with its own pickup code and barcode",
          "Happy-hour discounts limited by time and by quantity",
        ],
      },
      {
        group: "Invitations and RSVPs",
        items: [
          "Invitations sent by SMS and email, with RSVP links",
          "An RSVP form builder with approvals, attendance sessions and paid RSVPs",
          "SMS campaigns organizers can draft and send",
        ],
      },
      {
        group: "Money",
        items: [
          "Payments through Chapa and SantimPay, and admins can switch between them",
          "Pazimo Wallet: balances, deposits, PIN and biometric payments, and reconciliation",
          "A ledger that records every sale, fee and payout, backfilled from historical data",
          "Commission and VAT, organizer withdrawals, and separate balances for each revenue stream",
          "Pazimo Capital, which advances organizers money against their ticket sales, with its own dashboard",
        ],
      },
      {
        group: "Accounts and security",
        items: [
          "Sign-in with one-time SMS codes, locked after repeated wrong attempts",
          "Sign-in sessions people can revoke",
          "Separate access for customers, organizers, ushers, cinemas, venues and admins",
          "Closed security holes, including a password-reset code bypass and public endpoints that leaked organizers' personal data",
        ],
      },
      {
        group: "Running it",
        items: [
          "Deployed on an Ubuntu server behind Nginx and PM2, which I maintain",
          "Admin tools to push app updates (required or a reminder), send push campaigns and change the apps' look",
        ],
      },
    ],
  },
  {
    slug: "pazimo-mobile",
    name: "Pazimo Mobile",
    year: "2026",
    period: "Jul 2026 — now",
    platform: "mobile",
    kind: "Android app",
    role: "Built it from scratch, alone",
    featured: true,
    summary:
      "Pazimo's app for people going out: find events and films, buy tickets, pick cinema seats, order drinks, and send tickets to friends. I built it from scratch on my own, and it's on Google Play.",
    stack: ["React Native", "Expo", "TypeScript", "TanStack Query", "Zustand", "Firebase Cloud Messaging"],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.pazimo.user" },
    highlights: [],
    story: [
      {
        heading: "My role",
        body: "I started it in July 2026 as a full rebuild of Pazimo's old Flutter app. I designed the screens, wrote the app, and publish the Android releases. I wrote it in React Native so it shares a language with the website, and it uses the same API I maintain, so a feature can reach the website and the app at the same time.",
      },
    ],
    features: [
      {
        group: "Events and tickets",
        items: [
          "Discovery and search for events, films and venues",
          "Tickets kept on the phone between launches, with a QR code big enough to scan in one go",
          "Public RSVPs with QR passes, including RSVPs that need payment",
        ],
      },
      {
        group: "Cinema",
        items: [
          "A week of showtimes, and a zoomable seat map with a preview of the screen",
          "Snacks in the same checkout as the seats",
          "Seats are released when someone leaves without paying",
        ],
      },
      {
        group: "Drinks",
        items: ["Order drinks at an event or venue, then pick them up with a code"],
      },
      {
        group: "Sharing and chat",
        items: [
          "Send a ticket, a single cinema seat or part of a drink order to a friend, inside a Telegram-style chat",
          "Find contacts already on Pazimo and invite the rest by SMS",
          "Push notifications for messages and anything shared with you",
        ],
      },
      {
        group: "Wallet and payments",
        items: [
          "Pazimo Wallet, with Face ID, Touch ID or fingerprint to pay",
          "Payment methods come from the server, so admins can change them without an app update",
        ],
      },
      {
        group: "Account and reliability",
        items: [
          "SMS sign-in codes and phone verification",
          "A list of active sessions, each of which can be signed out",
          "Updates set by an admin, either required or a reminder",
          "A crash guard with a screen you can recover from",
        ],
      },
    ],
  },
  {
    slug: "pazimo-organizer",
    name: "Pazimo Organizer",
    year: "2026",
    period: "Sep 2026 — Oct 2026",
    platform: "mobile",
    kind: "Android and iOS app",
    role: "Built it from scratch, alone",
    featured: true,
    summary:
      "The app for the people running an event. Organizers follow their sales, ushers scan tickets at the door, and cashiers run cinema and bar counters. Everyone signs in the same way, and the app shows each person only what their role allows.",
    stack: ["React Native", "Expo", "TypeScript"],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.pazimo.organizer",
      appStore: "https://apps.apple.com/us/app/pazimo-organizer/id6751537794",
    },
    highlights: [],
    story: [
      {
        heading: "My role",
        body: "I built it from scratch, on my own, to replace Pazimo's old organizer app. Some of it needed server work too: the usher role didn't exist in the backend, so I added it there for this app.",
      },
    ],
    features: [
      {
        group: "Organizers",
        items: [
          "Balance and revenue for each event and for all time",
          "Every ticket sold, with invitations, admissions and top customers",
          "A bar tab with drink sales and happy-hour controls for start time, length and discounts",
          "An RSVP tab with attendance, approvals, sessions and types",
        ],
      },
      {
        group: "Ushers",
        items: [
          "Sign up with a phone number and unlock an event with a short code",
          "A camera scanner that checks each ticket or RSVP pass against that event",
          "Organizers can revoke an usher's access",
        ],
      },
      {
        group: "Cashiers",
        items: [
          "Cinema and venue counter scanners that refuse tickets outside showtime hours",
          "Hand over drinks by scanning the customer's pickup code",
        ],
      },
    ],
  },
  {
    slug: "tally",
    name: "Tally",
    year: "2026",
    period: "Nov 2026 — now",
    platform: "web",
    kind: "Web app, phone app and Telegram bot",
    role: "Built it alone",
    featured: true,
    summary:
      "An activity profile for Telegram channel creators. Every post becomes a square on a year-long grid, with streaks on the creator's own schedule, stats for each post, and a feed of what public channels are posting.",
    stack: ["Next.js", "Expo", "TypeScript", "SQLite", "Telegram Bot API", "Caddy"],
    links: { live: "https://tally.kalx.dev", liveLabel: "tally.kalx.dev", code: "https://github.com/Kaleab-Shewangizaw/tg-hub" },
    highlights: [],
    story: [
      {
        heading: "Why I built it",
        body: "Telegram channel creators have no simple way to see how consistently they post, and most streak apps punish a single day off. I wanted something calmer: a streak on your own schedule, rest days that don't count against you, and at most one gentle reminder a day.",
      },
      {
        heading: "How it's built",
        body: "A Telegram bot receives every post, and the web and phone apps read from one API. The rules for streaks, goals, medals, time zones and reminders live in a shared core with no platform code in it, covered by tests, so Telegram is just one adapter and another platform could be added later. Every Telegram update, real or simulated in development, goes through the same parser. I host it myself behind Caddy.",
      },
    ],
    features: [
      {
        group: "For creators",
        items: [
          "A year-long grid of posts per day, with live streams, polls and channel milestones marked on it",
          "Streaks and goals on your own schedule: daily, set days, or a number of posts a week",
          "Rest days and planned breaks that don't break a streak, and at most one reminder a day from the bot",
          "Medals that say exactly why they were earned",
          "Views, reactions and forwards for each post",
          "Year recap cards and a profile card, each downloadable as a picture",
        ],
      },
      {
        group: "For readers",
        items: [
          "A home feed of public channels' posts, with For you, Following and Trending tabs",
          "Like and save posts on Tally, and the feed ranks with them",
          "Explore and star channels",
        ],
      },
      {
        group: "Connecting a channel safely",
        items: [
          "A channel is only claimed when Telegram confirms you're its admin, or when its description holds a code only an admin could have put there",
          "Your Telegram account is linked through a one-time link to the bot, which is also what lets the bot message you",
          "Passwords are hashed with scrypt, and only hashes of session tokens are stored",
        ],
      },
      {
        group: "Phone app",
        items: ["Today's progress, the grid, streaks, recent posts and medals, with reminders on or off"],
      },
    ],
  },
  {
    slug: "qlink",
    name: "QLink",
    year: "2025",
    period: "Sep 2025 — Dec 2025",
    platform: "web",
    kind: "Website",
    role: "Built it alone",
    summary:
      "A question-and-answer site with a twist: as well as a public feed of questions, everyone gets links they can share so people can ask them questions anonymously.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Better Auth"],
    links: { live: "https://qlink-one.vercel.app", liveLabel: "qlink-one.vercel.app", code: "https://github.com/Kaleab-Shewangizaw/QLink" },
    highlights: [],
    story: [
      {
        heading: "What it is",
        body: "My longest-running side project, with over a hundred commits. It's a full Next.js app with its own API routes, accounts through Better Auth, and MongoDB for storage.",
      },
    ],
    features: [
      {
        group: "Features",
        items: [
          "Post questions, with pictures that are compressed before upload, and answer other people's",
          "Create shareable links that let anyone ask you a question anonymously",
          "Pages for the questions you've asked and the ones you've answered",
          "Only the owner of a question, answer or link can change or delete it, checked on the server",
        ],
      },
    ],
  },
  {
    slug: "chop",
    name: "Chop",
    year: "2026",
    period: "Feb 2026",
    platform: "tool",
    kind: "AI writing tool",
    role: "Built it alone",
    summary: "Turns one idea into posts for X, LinkedIn, Reddit, YouTube and Telegram, each written the way that platform reads.",
    stack: ["Next.js", "TypeScript", "Groq", "Llama 3.3", "Tesseract.js"],
    links: { live: "https://chop-content.vercel.app", liveLabel: "chop-content.vercel.app", code: "https://github.com/Kaleab-Shewangizaw/chop" },
    highlights: [],
    story: [
      {
        heading: "Why I built it",
        body: "Rewriting the same idea by hand for every social platform takes too long. I built Chop in about a week.",
      },
      {
        heading: "How it works",
        body: "Whatever you give it is turned into text first, then a Llama model on Groq writes a version for each platform you picked: a thread for X, a post for LinkedIn and Telegram, a title and post for Reddit, and a script for YouTube. If one model fails it tries the next, and if the AI isn't available at all it still returns a plain version instead of an error.",
      },
    ],
    features: [
      {
        group: "Features",
        items: [
          "Type, speak, or drop in a PDF, a Word file or a screenshot, which is read with OCR",
          "Choose which platforms to write for",
          "Copy each result, or preview it the way it would look when posted",
          "A searchable history of everything you made, kept in your browser",
        ],
      },
    ],
  },
  {
    slug: "creator-workspace",
    name: "Creator Workspace",
    year: "2026",
    period: "Jul 2026 — Aug 2026",
    platform: "tool",
    kind: "Writing studio for YouTube",
    role: "Built it alone",
    summary:
      "A writing studio for a YouTube channel that runs on your own computer: track video ideas through a pipeline, write scripts, keep notes beside them, and record the voice-over.",
    stack: ["React", "Vite", "Tailwind", "Node.js", "Express", "MongoDB"],
    links: { code: "https://github.com/Kaleab-Shewangizaw/creator-workspace" },
    highlights: [],
    story: [
      {
        heading: "Why I built it",
        body: "A friend was writing, planning and recording in three different apps. I made one place for all of it, and it runs entirely on your own machine, so scripts, notes and recordings never leave it.",
      },
    ],
    features: [
      {
        group: "Planning",
        items: [
          "A board that moves each video from idea to outline, draft, recording and published",
          "A calendar of publish dates, with a quick way to schedule anything unscheduled",
          "Quick capture: press C anywhere to note an idea",
          "A dashboard of scripts, word counts and what's coming up",
        ],
      },
      {
        group: "Writing",
        items: [
          "An editor with autosave, word count and an estimated running time",
          "A notes panel for title ideas, thumbnail notes, SEO tags, hooks, chapters and a publish checklist",
          "Search and filter scripts by stage or tag",
        ],
      },
      {
        group: "Voice",
        items: [
          "Record voice-over takes for each script, reorder them, and combine them into one WAV file",
          "Generate an AI voice-over in a US or British voice, entirely in the browser with no API key",
        ],
      },
    ],
  },
  {
    slug: "oweme",
    name: "OweMe",
    year: "2026",
    period: "Apr 2026 — Oct 2026",
    platform: "mobile",
    kind: "Android app",
    role: "Built it alone",
    summary: "Keeps track of money you lend to friends and money you borrow, on your phone and nowhere else.",
    stack: ["React Native", "Expo", "TypeScript"],
    links: { live: "https://t.me/kal_abX/591", liveLabel: "Download for Android", code: "https://github.com/Kaleab-Shewangizaw/OweMe" },
    highlights: [],
    story: [
      {
        heading: "Why I built it",
        body: "Lending money between friends usually runs on memory, and memory isn't always reliable.",
      },
      {
        heading: "How it's built",
        body: "Everything is stored on the phone, behind a PIN. The code is split into layers, with the money logic in a service that doesn't know how data is stored, so the local storage could be swapped for a server later without touching the screens.",
      },
    ],
    features: [
      {
        group: "Features",
        items: [
          "Record money lent or borrowed, with a category, priority, due date and note",
          "Settle a debt in full or in parts",
          "See each person's balance, and rename or merge people when the same friend was added twice",
          "Insights on what's due this week, what's overdue, and who borrows most often",
          "A PIN lock when the app opens",
        ],
      },
    ],
  },
  {
    slug: "curon",
    name: "Curon",
    year: "2025",
    period: "Dec 2025 — Jan 2026",
    platform: "tool",
    kind: "AI assistant · prototype",
    role: "Built it alone",
    summary:
      "An experiment in turning loose thoughts into tasks. You write what's on your mind, and a local AI model works out what you mean and what needs doing.",
    stack: ["Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Ollama"],
    links: { code: "https://github.com/Kaleab-Shewangizaw/Curon" },
    highlights: [],
    story: [
      {
        heading: "What it does",
        body: "Each thought is read by a Llama model running locally through Ollama. It finds the intents in it and the tasks they need, and compares them with what you've said before, so a thought can create something new or update or remove something you already had. When it isn't sure, it asks you a question and waits for your answer before it changes anything.",
      },
      {
        heading: "Where it stands",
        body: "The backend works. The web app was only started, and I've paused the project.",
      },
    ],
  },
  {
    slug: "rust-proxy",
    name: "Learning Rust",
    year: "2026",
    period: "May 2026 — now",
    platform: "tool",
    kind: "Learning project",
    role: "Learning on my own",
    summary:
      "My Rust practice, working toward a reverse proxy of my own. The latest piece is a command-line tool that chooses which backend server a request should go to.",
    stack: ["Rust"],
    links: { code: "https://github.com/Kaleab-Shewangizaw/RUST" },
    highlights: [],
    story: [
      {
        heading: "Why",
        body: "I configure reverse proxies for Pazimo all the time and wanted to understand how one works inside. I'm learning Rust by building the parts of one myself.",
      },
      {
        heading: "So far",
        body: "The repository follows the language from the basics through ownership, error handling, file I/O, traits and modules. The backend registry tool reads a list of servers from a config file, with each one's health, weight and state. It lets you list, inspect and update them from a prompt, picks the next healthy server in turn and skips unhealthy ones, and logs every decision to a file.",
      },
    ],
  },
  {
    slug: "yoinker",
    name: "Yoinker",
    year: "2026",
    period: "Jan 2026",
    platform: "tool",
    kind: "Browser extension · prototype",
    role: "Built it alone",
    summary: "The start of a browser extension for saving job posts while job hunting, so they don't live in forty open tabs.",
    stack: ["TypeScript", "React", "Vite", "Chrome extension"],
    links: { code: "https://github.com/Kaleab-Shewangizaw/Yoinker" },
    highlights: [],
    story: [
      {
        heading: "Where it stands",
        body: "An early prototype from a weekend. The extension adds a button to job pages on LinkedIn, Indeed, EthioJobs, GeezJobs and We Work Remotely, and reads the job title, company and location from the page. I was trying out a local AI model to pull out the rest of the details. A backend and website were set up but not built further.",
      },
    ],
  },
];

export const stack = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Rust", "Dart", "C++", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind", "Framer Motion"] },
  { group: "Mobile", items: ["React Native", "Expo", "Flutter", "Reanimated"] },
  { group: "Backend", items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Socket.IO", "REST"] },
  { group: "Infra", items: ["Linux", "Nginx", "Docker", "PM2", "CI/CD", "GitHub Actions", "Vercel"] },
];

export type Build = { name: string; client: string; href: string; label?: string; body: string; stack: string[] };

// logo: a file in public/logos. Entries without one show the org's initials.
export const timeline: { period: string; title: string; org: string; logo?: string; note: string; builds?: Build[] }[] = [
  { period: "2025 — now", title: "CTO", org: "Pazimo", logo: "/logos/pazimo.png", note: "Solo engineer behind the website, both phone apps and the servers they run on, from first design to launch." },
  {
    period: "2025 — now",
    title: "Full-stack Developer",
    org: "Prime Software",
    logo: "/logos/prime-software.jpg",
    note: "Built websites and tools for clients.",
    builds: [
      {
        name: "Proforma system",
        client: "Shrubs Marble & Granite",
        href: "https://proforma.shrubsmarble.com",
        body: "Staff create price quotes and managers approve them.",
        stack: [],
      },
      {
        name: "Customer order tracking",
        client: "Shrubs Marble & Granite",
        href: "https://customer.shrubsmarble.com",
        body: "Customers follow their order from cutting to delivery.",
        stack: [],
      },
      {
        name: "GojoHost support bot",
        client: "GojoHost",
        href: "https://t.me/Gojo_hostBot",
        label: "@Gojo_hostBot",
        body: "A Telegram bot that answers customers' hosting questions.",
        stack: [],
      },
    ],
  },
];

export const now = [
  "Building my own NGINX from scratch in Rust",
  "Shipping Pazimo's new mobile apps",
  "Running Pazimo's servers and deploys",
];
