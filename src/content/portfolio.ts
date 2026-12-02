/**
 * Every fact on the site lives here, so copy can change without touching layout.
 *
 * Sources — keep it that way; nothing below is invented:
 *   - Resume (Dec 2026): roles, dates, metrics, projects, skills, certifications, email.
 *   - pras-gh/evident: docs/PRD.md and README (problem, bet, architecture, stack).
 *   - pras-gh/usetrailai.com: landing copy (Trail's problem/bet) and the LinkedIn URL.
 *   - pras-gh/trail.core-: README (Trail ingestion core and stack).
 */

export const person = {
  name: "Prasoon Pathak",
  email: "prasoon.pathak275@gmail.com",
  linkedin: "https://www.linkedin.com/in/prasoonpathak",
  github: "https://github.com/pras-gh",
};

export const scenes = [
  { id: "thesis", number: "01", title: "The Thesis" },
  { id: "proof", number: "02", title: "The Proof" },
  { id: "method", number: "03", title: "The Method" },
  { id: "works", number: "04", title: "Selected Works" },
  { id: "craft", number: "05", title: "The Craft" },
  { id: "next", number: "06", title: "The Next Frame" },
] as const;

export type SceneId = (typeof scenes)[number]["id"];

/* ── 01 ─────────────────────────────────────────────────────────────── */

export const thesis = {
  headline: ["I decide what to build.", "Then I build it."],
  body: [
    "Most of the work in an AI product happens before the model: choosing the problem worth solving, and deciding how you’d know you solved it. That’s the part I start with.",
    "I take an ambiguous customer problem, cut it down until it can be measured, design the experiment that could prove me wrong — and then write the production system that answers it: the evals, the routing, the retrieval and the backend underneath.",
  ],
  path: ["Customer problem", "Product strategy", "Experiment design", "Production AI"],
};

/* ── 02 ─────────────────────────────────────────────────────────────── */

export const proof = {
  lede: "Three numbers, three different levers — infrastructure, product and growth.",
  metrics: [
    {
      sign: "−",
      value: 30,
      label: "LLM inference cost",
      how: "Routed models across providers with LiteLLM.",
      where: "Founding Engineer, stealth startup · 2025",
    },
    {
      sign: "−",
      value: 12,
      label: "Drop-off in onboarding and checkout",
      how: "Designed the A/B experiments behind it.",
      where: "Product Intern, Spekart · 2024",
    },
    {
      sign: "+",
      value: 15,
      label: "Lead conversion",
      how: "Targeted Brevo campaigns, built with marketing, design and engineering.",
      where: "Product Intern, Spekart · 2024",
    },
  ],
};

/* ── 03 ─────────────────────────────────────────────────────────────── */

export const method = [
  {
    principle: "Problem before solution.",
    gloss: "I don’t choose a model until I can say, in one sentence, who is stuck and why.",
  },
  {
    principle: "Every bet gets a metric.",
    gloss: "If I can’t name the number that should move, it isn’t a bet yet. It’s a wish.",
  },
  {
    principle: "Evals over vibes.",
    gloss: "A demo that feels right proves nothing. Component-level evals tell you which part is wrong.",
  },
  {
    principle: "Ship small, learn fast.",
    gloss: "Small releases behind flags, read in the data the same week.",
  },
  {
    principle: "Cost is a feature.",
    gloss: "A model nobody can afford to run is a prototype. Routing across providers cut inference cost by 30%.",
  },
  {
    principle: "Talk to users weekly.",
    gloss: "A roadmap goes stale faster than code. Conversations keep it honest.",
  },
];

/* ── 04 ─────────────────────────────────────────────────────────────── */

export type Project = {
  id: "evident" | "trail" | "aiworks";
  name: string;
  role: string;
  positioning: string;
  subline: string;
  problem: string;
  bet: string;
  built: string[];
  outcome?: { value: string; label: string };
  stack: string[];
  link?: { href: string; label: string };
};

export const works: { lede: string; projects: Project[] } = {
  lede: "Three bets — one on evidence, one on small-business finance, one on putting AI to work.",
  projects: [
    {
      id: "evident",
      name: "Evident",
      role: "Product & engineering",
      positioning: "Understand any public company in 60 seconds.",
      subline: "A memory for every public company, where every answer cites a page and a paragraph.",
      problem:
        "A public company files thousands of pages a decade. Search tools return passages; AI summaries return prose with no source. Analysts still carry the history in their heads — and rebuild it every quarter.",
      bet: "Make the company, not the chunk, the unit of memory. Build it ahead of the question, give it a time axis, and never answer anything that can’t cite a page and a paragraph.",
      built: [
        "A company memory graph over SEC filings and earnings transcripts, on pgvector.",
        "Schema-validated extraction and semantic retrieval that turn unstructured filings into structured, queryable data.",
        "Evidence views that open the original filing at the cited paragraph.",
        "S&P 500 sync from EDGAR: submissions, company facts, and a latest-filings feed polled every ten minutes.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Next.js",
        "PostgreSQL + pgvector",
        "Alembic",
        "Ingest → memory → diff workers",
        "AI gateway across Claude, Gemini, Groq",
        "Voyage / Gemini / OpenAI embeddings",
      ],
    },
    {
      id: "trail",
      name: "TRAIL.AI",
      role: "Backend & AI engineering",
      positioning: "Accounting and compliance for small businesses.",
      subline: "Books that reconcile continuously, instead of in a month-end scramble.",
      problem:
        "Small businesses meet their books at month-end, in a scramble — and find GST dues, ITC mismatches and cash pressure after they’ve already hurt.",
      bet: "Categorise and reconcile continuously, warn early, and answer the questions owners actually ask — can we hire, should we worry about compliance — with the context behind the answer.",
      built: [
        "Backend modules for authentication, role-based access control and financial data management behind GST and compliance workflows.",
        "Retrieval and prompt orchestration, tuned until response accuracy rose 25%.",
        "An ingestion core that turns CSV and PDF uploads into canonical raw records with versioned normalisation.",
      ],
      outcome: { value: "+25%", label: "Response accuracy" },
      stack: [
        "TypeScript",
        "Turborepo",
        "NestJS",
        "BullMQ",
        "PostgreSQL + Prisma",
        "Redis",
        "S3-compatible storage",
        "Sentry",
        "PostHog",
      ],
    },
    {
      id: "aiworks",
      name: "aiworks",
      role: "Co-Founder · Feb 2026 — Present",
      positioning: "Put AI to work. Where it matters.",
      subline: "An AI engineering studio that owns the implementation, end to end.",
      problem:
        "Teams want AI in production and stall on everything in between — models, agents, integrations, and knowing whether any of it actually works.",
      bet: "Own the implementation end to end, and judge every model by component-level evals rather than by how good the demo looks.",
      built: [
        "Product strategy and technical execution for production AI — client problems turned into requirements and technical roadmaps.",
        "Component-level LLM evaluation that measures hallucinated endpoint paths and field detection, used to choose models and steer prompt experiments.",
      ],
      stack: ["LLM evaluation", "Model selection", "Prompt experiments", "Requirements & roadmaps"],
      link: { href: "https://withaiworks.com", label: "withaiworks.com" },
    },
  ],
};

/* ── 05 ─────────────────────────────────────────────────────────────── */

export const craft = {
  lede: "Four disciplines, one person — indexed like the back of a book, with where each was put to work.",
  disciplines: [
    {
      numeral: "I",
      name: "Product strategy",
      line: "Turning a vague problem into a decision someone can act on.",
      entries: [
        ["Requirements gathering", "aiworks"],
        ["Technical roadmaps", "aiworks"],
        ["A/B experiment design", "Spekart"],
        ["Feature rollouts · LaunchDarkly", "Spekart"],
        ["Market research", "Evident"],
        ["Reporting", "Toolkit"],
      ],
    },
    {
      numeral: "II",
      name: "AI / LLM engineering",
      line: "Models chosen by evidence, routed by cost, measured by component.",
      entries: [
        ["LLM evaluation · model selection", "aiworks"],
        ["Model routing · LiteLLM", "Stealth startup"],
        ["Multi-agent assistants · Claude API, LangChain", "Stealth startup"],
        ["Recommendation pipelines · AutoGen, BM25, vectors", "Stealth startup"],
        ["RAG · pgvector · schema-validated extraction", "Evident"],
        ["Retrieval & prompt orchestration", "Trail.ai"],
      ],
    },
    {
      numeral: "III",
      name: "Data & analytics",
      line: "The number that tells you whether the bet paid off.",
      entries: [
        ["PostgreSQL", "Evident · Trail.ai"],
        ["Product analytics · Mixpanel", "Spekart"],
        ["SQL · MySQL · KPI tracking", "Toolkit"],
        ["Data analysis", "Data Science minor"],
      ],
    },
    {
      numeral: "IV",
      name: "Backend engineering",
      line: "The unglamorous part that decides whether it ships.",
      entries: [
        ["Auth · RBAC · financial data services", "Trail.ai"],
        ["FastAPI · ingestion workers", "Evident"],
        ["NestJS · BullMQ · Prisma · Redis", "Trail.ai"],
        ["Python · C++ · Docker", "Toolkit"],
        ["CI/CD", "Spekart"],
      ],
    },
  ],
  experience: [
    {
      role: "Co-Founder",
      org: "aiworks",
      dates: "Feb 2026 — Present",
      line: "Product strategy and technical execution for production AI. Client problems into requirements and roadmaps; component-level evals that decide models and prompts.",
    },
    {
      role: "Founding Engineer",
      org: "Stealth startup",
      dates: "Aug 2025 — Dec 2025",
      line: "Backend for multi-agent sales and support assistants on Claude and LangChain. Personalised recommendation pipelines. LiteLLM routing that cut inference cost 30%.",
    },
    {
      role: "Product Intern",
      org: "Spekart",
      dates: "Jul 2024 — Nov 2024",
      line: "A/B experiments on onboarding and checkout that cut drop-off 12%. Rollouts through LaunchDarkly, Mixpanel and CI/CD. Brevo campaigns that lifted lead conversion 15%.",
    },
  ],
  education: {
    degree: "B.Tech, Electrical & Electronics Engineering — Minor in Data Science",
    school: "University Institute of Technology, RGPV Bhopal",
    dates: "2023 — 2027",
  },
  certifications: [
    { name: "AWS Certified Cloud Practitioner", issuer: "AWS" },
    { name: "Deep Research with LangGraph", issuer: "LangChain Academy" },
  ],
};

/* ── 06 ─────────────────────────────────────────────────────────────── */

export const nextFrame = {
  headline: ["The next story is", "still being written."],
  invite: "If you have a problem that hasn’t been framed yet, I’d like to hear it.",
};
