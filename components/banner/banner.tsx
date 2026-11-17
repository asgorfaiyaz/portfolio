import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

function Banner() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col justify-center px-4 pt-16 sm:px-6 sm:pt-24 lg:py-24 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Narrative & Actions (7 cols on lg) */}
        <div className="space-y-6 lg:col-span-7">
          <Badge
            variant="outline"
            className="border-border bg-surface-raised/80 px-3 py-1 text-xs text-foreground-muted"
          >
            <Terminal className="size-3.5 text-foreground-subtle" />
            <span>Full Stack Developer</span>
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl sm:leading-[1.1]">
            Hi, I&apos;m Faiyaz.
            <br />
            <span className="text-foreground-muted font-normal">
              In love with Next.js &amp; TypeScript.
            </span>
          </h1>

          <p className="max-w-2xl text-lg text-foreground-muted leading-relaxed">
            Full Stack Developer with{" "}
            <span className="font-semibold text-foreground">
              10+ completed projects
            </span>{" "}
            built across the{" "}
            <span className="inline-flex items-center rounded-md border border-border bg-surface-raised/90 px-2 py-0.5 font-mono text-sm font-semibold text-foreground">
              PERN
            </span>{" "}
            and{" "}
            <span className="inline-flex items-center rounded-md border border-border bg-surface-raised/90 px-2 py-0.5 font-mono text-sm font-semibold text-foreground">
              MERN
            </span>{" "}
            ecosystems. Focused on writing clean, maintainable code and building
            real-world web applications that scale.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="#projects"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "font-medium gap-2 shadow-xs",
              })}
            >
              Explore Projects
              <ArrowDown className="size-4" />
            </Link>

            <Link
              href="#contact"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "font-medium gap-2 border-border",
              })}
            >
              Get in touch
              <ArrowUpRight className="size-4 text-foreground-subtle" />
            </Link>
          </div>

          {/* Quick Technical Stack Indicator */}
          <div className="pt-4 border-t border-border-subtle">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-foreground-subtle">
              <span className="text-foreground-muted">Core Focus:</span>
              <span>Next.js 16</span>
              <span>•</span>
              <span>TypeScript</span>
              <span>•</span>
              <span>PostgreSQL / MongoDB</span>
              <span>•</span>
              <span>Node / Express</span>
            </div>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative flex items-center justify-center lg:justify-end lg:col-span-5">
          <div className="group relative aspect-square w-[min(100%,20rem)] rounded-full border border-border/80 bg-surface-raised p-2 shadow-2xl ring-1 ring-foreground/10 sm:w-80 lg:w-full lg:max-w-md">
            <div className="absolute inset-2 overflow-hidden rounded-full">
              <Image
                src="/images/profile-02.JPG"
                alt="Portrait of Faiyaz"
                fill
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 320px, 448px"
                priority
                className="rounded-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
