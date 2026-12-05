export const LINKS = {
  linkedin: "https://www.linkedin.com/in/wakita181009/",
  github: "https://github.com/wakita181009",
  coffee: "https://buymeacoffee.com/wakita181009",
} as const;

export interface Stat {
  value: string;
  suffix?: string;
  label: string;
}

export const STATS: readonly Stat[] = [
  { value: "10B", suffix: "+", label: "Monthly ad impressions served" },
  { value: "1,000", suffix: "+", label: "Publisher sites in 15 countries" },
  { value: "20%", label: "Cut in monthly GCP spend" },
  { value: "70", label: "Engineers led across 4 countries" },
];

export interface Position {
  title: string;
  period?: string;
  highlights: readonly string[];
}

export interface Role {
  company: string;
  url: string;
  period: string;
  note?: string;
  positions: readonly Position[];
}

export const ROLES: readonly Role[] = [
  {
    company: "LR, Inc.",
    url: "https://lr.run",
    period: "Nov 2026 – Present",
    positions: [{ title: "VP of Engineering", highlights: [] }],
  },
  {
    company: "AnyMind Group",
    url: "https://anymindgroup.com",
    period: "Oct 2017 – Oct 2026",
    note: "Brand-enablement technology company, TSE: 5027, operating in 15 countries",
    positions: [
      {
        title: "VP of Engineering",
        period: "2025 – 2026",
        highlights: [
          "Ran engineering strategy for up to 70 engineers across Japan, Thailand, Vietnam and India.",
          "Cut monthly GCP spend by 20% through commitment planning, GKE tuning, a CDN migration and private-network consolidation.",
          "Rolled out Claude Code company-wide and kept its cost down by splitting usage between Claude subscriptions and OpenRouter, with OpenTelemetry-based adoption metrics.",
          "Took the internal AI agent, AnyAI, from prototype to production on Cloud Run with the Claude Agent SDK and multiple MCP servers.",
          "Unified authentication for 20+ subsystems and introduced DORA-based engineering metrics.",
        ],
      },
      {
        title: "Head of Engineering",
        period: "2024",
        highlights: [
          "Replaced public gRPC endpoints with a Shared VPC and a six-cluster GKE fleet.",
          "Introduced an org-wide gRPC schema registry used by 8 teams and 30+ services.",
          "Put five products behind a single Apollo Federation GraphQL gateway.",
        ],
      },
      {
        title: "Tech Lead / Senior Software Engineer",
        period: "2017 – 2023",
        highlights: [
          "Designed AnyX on Kotlin, Spring Boot and Arrow-kt; its clean-architecture layout became the company standard.",
          "Scaled AnyManager's CDN-based ad delivery to 10B+ monthly impressions on 1,000+ publisher sites.",
          "Modeled 100M+ user records on Cloud Spanner with a three-level interleaved hierarchy.",
          "Moved impression logging to GCS batch loads into BigQuery, removing streaming-insert costs at that scale.",
        ],
      },
    ],
  },
  {
    company: "FourM",
    url: "https://corp.fourm.jp",
    period: "Apr 2016 – Sep 2017",
    note: "Ad-tech startup, acquired by AnyMind Group in 2017",
    positions: [
      {
        title: "Software Engineer (sole engineer)",
        highlights: ["Built the entire ad-tech platform alone on Python/Django, Angular and GCP."],
      },
    ],
  },
];

export interface LinkItem {
  title: string;
  description: string;
  meta: string;
  url: string;
}

export const PROJECTS: readonly LinkItem[] = [
  {
    title: "zod-aot",
    description:
      "Compiles Zod schemas into validation functions at build time. Existing schemas stay as they are and validate 2–60× faster.",
    meta: "TypeScript",
    url: "https://github.com/wakita181009/zod-aot",
  },
  {
    title: "sqlc-ts",
    description:
      "Type-safe TypeScript generated from plain SQL files and checked against the schema with sqlc, with no database connection needed. Supports PostgreSQL, SQLite and MySQL.",
    meta: "TypeScript",
    url: "https://github.com/wakita181009/sqlc-ts",
  },
  {
    title: "vault-mcp",
    description:
      "A remote MCP server on Cloudflare Workers that gives Claude read and write access to a GitHub-hosted Obsidian vault.",
    meta: "TypeScript",
    url: "https://github.com/wakita181009/vault-mcp",
  },
  {
    title: "python-dateutil-rs",
    description: "A drop-in, Rust-powered replacement for python-dateutil.",
    meta: "Rust · Python",
    url: "https://github.com/wakita181009/dateutil-rs",
  },
];

export const WRITING: readonly LinkItem[] = [
  {
    title: "LLMs remember your code, not your life: Building a portable personal context layer",
    description: "Article · The Next Web",
    meta: "Sep 2026",
    url: "https://thenextweb.com/news/llms-remember-code-not-life-portable-context-layer",
  },
  {
    title: "Interview with Tetsuya Wakita",
    description: "Interview · Finbold",
    meta: "Nov 2026",
    url: "https://finbold.com/tetsuya-wakita-interview/",
  },
];

export const SKILLS: readonly { label: string; items: readonly string[] }[] = [
  {
    label: "Languages",
    items: ["TypeScript", "Python", "Kotlin", "Rust", "Go", "Java", "Haskell"],
  },
  {
    label: "Cloud",
    items: [
      "GCP",
      "GKE",
      "Cloud Run",
      "Spanner",
      "BigQuery",
      "Pub/Sub",
      "AWS",
      "Kubernetes",
      "Terraform",
    ],
  },
  { label: "APIs", items: ["gRPC", "GraphQL Federation", "REST", "Event-driven messaging"] },
  { label: "AI", items: ["Claude Agent SDK", "MCP", "LLM observability (OpenTelemetry)"] },
  {
    label: "Architecture",
    items: ["Clean Architecture", "DDD", "Functional programming (Arrow-kt)", "CQRS"],
  },
];

export const EDUCATION: readonly string[] = [
  "B.Eng., Industrial Engineering & Management, Tokyo Institute of Technology, 2016",
  "Google Cloud Professional Cloud Database Engineer, 2024",
];
