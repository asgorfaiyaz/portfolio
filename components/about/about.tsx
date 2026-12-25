import Link from "next/link";
import { ArrowUpRight, Clapperboard, Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Fact {
  label: string;
  value: string;
  live?: boolean;
}

const FACTS: Fact[] = [
  {
    label: "Background",
    value: "One year self-taught, then two bootcamps",
  },
  {
    label: "Core stack",
    value: "PERN & MERN \u00b7 TypeScript",
  },
  {
    label: "Training",
    value: "Programming Hero \u00b7 Batch 14 and Batch 8",
  },
  {
    label: "Learning now",
    value: "RAG \u00b7 LangChain \u00b7 AI agents \u00b7 Docker",
  },
  {
    label: "Daily practice",
    value: "10 to 12 hours a day, consistently",
  },
  {
    label: "Availability",
    value: "Full-stack or backend, remote-friendly",
    live: true,
  },
];

interface JourneyStep {
  phase: string;
  title: string;
  detail: string;
  current?: boolean;
}

const JOURNEY: JourneyStep[] = [
  {
    phase: "Year one",
    title: "Self-taught on YouTube",
    detail:
      "Free tutorials and small projects, building JavaScript fundamentals before any formal training.",
  },
  {
    phase: "Batch 14",
    title: "Full-Stack Web Development",
    detail:
      "Intensive MERN training, hands-on projects, and eight problem-solving contests.",
  },
  {
    phase: "Batch 8 · in progress",
    title: "AI Engineering",
    detail:
      "TypeScript-based: PostgreSQL, Drizzle, Docker, LLM apps, RAG, and agents.",
  },
  {
    phase: "Now",
    title: "Building and applying",
    detail:
      "Learning Docker and AI agents while looking for a first full-time role.",
    current: true,
  },
];

const PROFILE_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/asgorfaiyaz",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/asgorfaiyaz",
    Icon: FaLinkedin,
  },
];

export function About() {
  return (
    <section id="about" className="border-t border-border/60 py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <Badge
            variant="outline"
            className="border-border bg-surface-raised/80 px-3 py-1 text-xs text-foreground-muted"
          >
            <Terminal className="size-3.5 text-foreground-subtle" />
            <span>01 / About</span>
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.15]">
            Self-taught first. Trained second. Building ever since.
          </h2>

          <p className="text-lg text-foreground-muted leading-relaxed">
            A year of self-teaching, two bootcamps, and a daily build habit.
            Here is where that stands.
          </p>
        </div>

        {/* Narrative + Fact Sheet */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="max-w-2xl space-y-5 lg:col-span-7">
            <p className="text-base text-foreground-muted leading-relaxed sm:text-lg">
              My path didn&apos;t start with a computer science degree. A year
              before any formal training, I was learning web development from
              free tutorials, with Web Dev Simplified and JavaScript Mastery as
              my first teachers, building small projects and getting the
              JavaScript fundamentals solid. That year gave me the skill I lean
              on most: learning quickly, without someone standing over my
              shoulder.
            </p>

            <p className="text-base text-foreground-muted leading-relaxed sm:text-lg">
              Then came Programming Hero&apos;s Full-Stack Web Development
              bootcamp (Batch 14): five months of intensive MERN training,
              hands-on project work, and eight problem-solving contests. I&apos;m
              now partway through Batch 8, Next Level Software Development with
              AI Engineering, a TypeScript-based program covering PostgreSQL,
              Drizzle ORM, and Docker, alongside LLM applications, RAG,
              LangChain, and AI agents.
            </p>

            <figure className="border-l-2 border-border pl-5 pt-1">
              <blockquote className="text-base font-medium leading-relaxed text-foreground sm:text-lg">
                &ldquo;I can add value from day one, not because of what I
                already know, but because of how fast I learn and how
                consistently I show up.&rdquo;
              </blockquote>
            </figure>

            <div className="space-y-2 border-t border-border-subtle pt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
                The work I enjoy
              </p>
              <p className="text-sm text-foreground-muted leading-relaxed sm:text-base">
                I like owning a feature end to end — shaping a clean interface,
                designing the API and schema behind it, and then making sure the
                whole thing holds up when real users touch it. Give me a
                well-defined problem, a database that needs to stay consistent,
                or a payment flow that has to be airtight, and I will happily
                lose track of time on it. I care about readable code, fast
                feedback, and small details that make a product feel finished.
              </p>
            </div>

            <div className="space-y-2 border-t border-border-subtle pt-5">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
                <Clapperboard className="size-3.5" />
                Off the clock
              </p>
              <p className="text-sm text-foreground-muted leading-relaxed">
                Outside of engineering, I love movies and TV series. Watching
                them regularly has made me fluent and articulate in English,
                which lets me collaborate naturally with international and
                remote teams.
              </p>
            </div>
          </div>

          {/* Fact Sheet */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-xs sm:p-7">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  At a glance
                </span>
                <Terminal className="size-3.5 text-foreground-subtle/60" />
              </div>

              <dl className="divide-y divide-border-subtle">
                {FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                  >
                    <dt className="shrink-0 pt-0.5 font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
                      {fact.label}
                    </dt>
                    <dd className="text-left text-sm font-medium leading-snug text-foreground sm:text-right">
                      {fact.live ? (
                        <span className="inline-flex items-start gap-2 text-left">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-status-online animate-pulse" />
                          <span>{fact.value}</span>
                        </span>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Journey Rail */}
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute inset-y-2 left-0 w-px bg-border md:hidden"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-2 hidden h-px bg-border md:block"
          />

          <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
            {JOURNEY.map((step) => (
              <li key={step.title} className="relative pl-6 md:pl-0 md:pt-8">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full",
                    step.current
                      ? "bg-status-online ring-4 ring-status-online/15"
                      : "bg-foreground-subtle",
                  )}
                />

                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
                  {step.phase}
                </p>
                <h3 className="mt-2 text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-foreground-muted leading-relaxed">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Section Footer: Availability + Profiles */}
        <div className="mt-12 flex flex-col gap-5 border-t border-border-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-foreground-muted">
            Ready to bring this to a real team.
          </p>

          <div className="flex items-center gap-5">
            {PROFILE_LINKS.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground-muted transition-colors hover:text-foreground"
              >
                <Icon className="size-3.5" />
                <span>{label}</span>
                <ArrowUpRight className="size-3 opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
