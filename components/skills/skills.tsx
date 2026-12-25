import { Badge } from "@/components/ui/badge";
import {
  Boxes,
  Code2,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  SiBetterauth,
  SiClerk,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiGit,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiShadcnui,
  SiStripe,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
} from "react-icons/si";
import { cn } from "@/lib/utils";

type DepthLevel = 2 | 3 | 4 | 5;

interface DepthItem {
  name: string;
  level: DepthLevel;
}

interface SkillCategory {
  id: string;
  number: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  depth: DepthItem[];
  skills: string[];
}

const LEVEL_LABELS: Record<DepthLevel, string> = {
  5: "Core",
  4: "Daily",
  3: "Working",
  2: "Exploring",
};

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend & UI Engineering",
    icon: Layers,
    description:
      "Crafting reactive, accessible, and high-performance interfaces with modern state management.",
    depth: [
      { name: "TypeScript", level: 5 },
      { name: "React / Next.js", level: 5 },
      { name: "Tailwind CSS", level: 4 },
    ],
    skills: [
      "Next.js 16 (App Router)",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Zustand",
      "Redux / RTK Query",
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend & Server Architecture",
    icon: Server,
    description:
      "Developing resilient server-side services, robust REST APIs, and third-party payment integrations.",
    depth: [
      { name: "RESTful APIs", level: 5 },
      { name: "Node.js / Express", level: 4 },
      { name: "Stripe Payments", level: 3 },
    ],
    skills: ["Node.js", "Express.js", "Stripe Payments", "RESTful APIs"],
  },
  {
    id: "database",
    number: "03",
    title: "Databases & Data Modeling",
    icon: Database,
    description:
      "Designing relational schemas and document stores with type-safe query builders and migrations.",
    depth: [
      { name: "PostgreSQL", level: 4 },
      { name: "MongoDB", level: 4 },
      { name: "Drizzle ORM", level: 3 },
    ],
    skills: ["PostgreSQL", "MongoDB", "Mongoose", "Drizzle ORM"],
  },
  {
    id: "auth-tools",
    number: "04",
    title: "Authentication & Dev Tooling",
    icon: ShieldCheck,
    description:
      "Securing user identities and leveraging modern development environments to ship with speed.",
    depth: [
      { name: "Git & GitHub", level: 5 },
      { name: "Better Auth / Clerk", level: 3 },
      { name: "Docker / AI Agents", level: 2 },
    ],
    skills: ["Better Auth", "Clerk", "Git & GitHub"],
  },
];

const SKILL_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "Next.js 16 (App Router)": SiNextdotjs,
  React: SiReact,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "shadcn/ui": SiShadcnui,
  "TanStack Query": SiTanstack,
  Zustand: Layers,
  "Redux / RTK Query": SiRedux,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "Drizzle ORM": SiDrizzle,
  "Stripe Payments": SiStripe,
  "RESTful APIs": Code2,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  "Better Auth": SiBetterauth,
  Clerk: SiClerk,
  "Git & GitHub": SiGit,
  "Docker / AI Agents": SiDocker,
};

function DepthMeter({ item }: { item: DepthItem }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-foreground">
          {item.name}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-foreground-subtle">
          {LEVEL_LABELS[item.level]}
        </span>
      </div>
      <div
        className="grid grid-cols-5 gap-1"
        role="img"
        aria-label={`${item.name}: ${LEVEL_LABELS[item.level]} proficiency (${item.level} of 5)`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 rounded-full",
              i < item.level
                ? item.level === 2
                  ? "bg-foreground-subtle/60"
                  : "bg-foreground/80"
                : "bg-border-subtle",
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="border-t border-border/60 py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <Badge
            variant="outline"
            className="border-border bg-surface-raised/80 px-3 py-1 text-xs text-foreground-muted"
          >
            <Terminal className="size-3.5 text-foreground-subtle" />
            <span>02 / Skills &amp; Architecture</span>
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.15]">
            Technologies &amp; tools I build with daily.
          </h2>

          <p className="text-lg text-foreground-muted leading-relaxed">
            A breakdown of my technical stack across the full application
            lifecycle—focused on type safety, speed, and maintainable structure.
          </p>
        </div>

        {/* 4-Domain Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card/60 p-6 sm:p-8 backdrop-blur-xs transition-all duration-300 hover:border-border-hover hover:bg-surface-raised/40"
              >
                <div>
                  {/* Top Bar: Icon + Domain Number */}
                  <div className="flex items-center justify-between pb-5">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-border/80 bg-surface-raised text-foreground transition-transform duration-300 group-hover:scale-105">
                      <Icon className="size-5 text-foreground" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-foreground-subtle">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm text-foreground-muted leading-relaxed">
                    {category.description}
                  </p>

                  {/* Graphical Depth Meters */}
                  <div className="mt-6 space-y-3 border-t border-border-subtle pt-5">
                    {category.depth.map((item) => (
                      <DepthMeter key={item.name} item={item} />
                    ))}
                  </div>
                </div>

                {/* Skill Pills */}
                <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-border-subtle">
                  {category.skills.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill] ?? Boxes;

                    return (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-surface-raised/70 px-2.5 py-1 font-mono text-xs text-foreground transition-colors group-hover:border-border hover:bg-surface-overlay"
                      >
                        <SkillIcon className="size-3.5 shrink-0 text-foreground-subtle" />
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 font-mono text-[11px] text-foreground-subtle">
          Depth bars reflect day-to-day working focus, not years of experience.
        </p>
      </div>
    </section>
  );
}

export default Skills;
