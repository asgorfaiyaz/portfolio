import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase, Terminal, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  detail: string;
  highlights: string[];
}

const EDUCATION: TimelineEntry[] = [
  {
    period: "2026 · In progress",
    title: "Next Level Software Development with AI Engineering",
    organization: "Programming Hero · Batch 8",
    detail:
      "A TypeScript-focused advanced program extending full-stack engineering into containers, LLM applications, and retrieval systems.",
    highlights: [
      "TypeScript, PostgreSQL, Drizzle ORM",
      "Docker and containerized workflows",
      "LLM apps, RAG, LangChain, and AI agents",
    ],
  },
  {
    period: "2025 – 2026 · 5 months",
    title: "Full-Stack Web Development",
    organization: "Programming Hero · Batch 14",
    detail:
      "Intensive MERN bootcamp combining daily hands-on builds, code reviews, and eight timed problem-solving contests.",
    highlights: [
      "MongoDB, Express, React, Node.js",
      "Team projects and eight problem-solving contests",
      "REST APIs, authentication, and deployment",
    ],
  },
  {
    period: "2024 – 2025",
    title: "Self-Taught Web Development",
    organization: "Independent study",
    detail:
      "A year of free tutorials and small projects before formal training, learning JavaScript fundamentals and learning how to learn without a mentor.",
    highlights: [
      "JavaScript fundamentals, HTML, CSS",
      "Guided by Web Dev Simplified and JavaScript Mastery",
      "Small projects built and rebuilt from scratch",
    ],
  },
];

const EXPERIENCE: TimelineEntry[] = [
  {
    period: "2025 – Present",
    title: "Independent Full-Stack Development",
    organization: "Personal & portfolio projects",
    detail:
      "Designing, building, and deploying complete web applications end to end — from schema and API design to the interface — with a consistent 10 to 12 hour daily build practice.",
    highlights: [
      "Shipped PizzaHub (multi-vendor platform with Stripe webhooks and three role-based dashboards)",
      "Built EventHive (PostgreSQL REST API with atomic ticket reservations and raw parameterized SQL)",
      "Built Elevate Social (community event platform consuming a decoupled API and auth service)",
    ],
  },
  {
    period: "Now",
    title: "Open to first full-time role",
    organization: "Full Stack or Backend · Remote-friendly",
    detail:
      "Looking for a team where I can contribute to production features from day one while growing in system design, AI engineering, and scalable backend architecture.",
    highlights: [
      "Available for full-time, contract, and collaborative work",
      "Comfortable across TypeScript, React/Next.js, Node/Express, PostgreSQL, and MongoDB",
    ],
  },
];

function EntryList({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-8 border-l border-border pl-6 sm:pl-8">
      {entries.map((entry) => (
        <li key={entry.title} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[29px] top-1.5 size-2 rounded-full bg-foreground/70 ring-4 ring-background sm:-left-[37px]"
          />
          <p className="font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
            {entry.period}
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
            {entry.title}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-foreground-muted">
            {entry.organization}
          </p>
          <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
            {entry.detail}
          </p>
          <ul className="mt-4 space-y-2">
            {entry.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs text-foreground-muted leading-relaxed"
              >
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-status-online" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function Journey() {
  return (
    <section id="journey" className="border-t border-border/60 py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <Badge
            variant="outline"
            className="border-border bg-surface-raised/80 px-3 py-1 text-xs text-foreground-muted"
          >
            <Terminal className="size-3.5 text-foreground-subtle" />
            <span>03 / Education &amp; Experience</span>
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.15]">
            No CS degree. A deliberate education and real shipped work.
          </h2>

          <p className="text-lg text-foreground-muted leading-relaxed">
            My qualification comes from self-directed study, two intensive
            bootcamps, and the discipline of building complete products in
            public.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="mb-8 flex items-center gap-2.5 border-b border-border-subtle pb-4">
              <GraduationCap className="size-5 text-foreground-subtle" />
              <h3 className="text-base font-semibold text-foreground">
                Education &amp; Training
              </h3>
            </div>
            <EntryList entries={EDUCATION} />
          </div>

          <div className="lg:col-span-6">
            <div className="mb-8 flex items-center gap-2.5 border-b border-border-subtle pb-4">
              <Briefcase className="size-5 text-foreground-subtle" />
              <h3 className="text-base font-semibold text-foreground">
                Experience &amp; Practice
              </h3>
            </div>
            <EntryList entries={EXPERIENCE} />

            <div className="mt-8 flex flex-col gap-3 rounded-xl border border-border bg-card/60 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-foreground-muted">
                Want to see the work behind these entries?
              </p>
              <Link
                href="#projects"
                className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:underline"
              >
                Browse projects
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
