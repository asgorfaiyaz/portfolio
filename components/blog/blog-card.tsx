import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { BlogStory } from "@/lib/blog-data";

interface BlogCardProps {
  story: BlogStory;
  index: number;
}

export function BlogCard({ story, index }: BlogCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-border bg-card/60 p-6 sm:p-7 backdrop-blur-xs transition-colors duration-300 hover:border-border-hover hover:bg-surface-raised/40">
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-4">
          <Badge
            variant="outline"
            className="border-border bg-surface-raised/80 font-mono text-[11px] text-foreground-muted"
          >
            <BookOpen className="size-3 text-foreground-subtle" />
            <span>{story.category}</span>
          </Badge>
          <span className="font-mono text-xs text-foreground-subtle">
            [{String(index + 1).padStart(2, "0")}]
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
            {story.date} · {story.readingTime}
          </p>
          <h3 className="text-xl font-bold tracking-tight text-foreground leading-snug">
            <Link
              href={`/blog/${story.slug}`}
              className="outline-none focus-visible:underline"
            >
              {story.title}
            </Link>
          </h3>
          <p className="text-sm text-foreground-muted leading-relaxed">
            {story.excerpt}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground-subtle">
          <Clock className="size-3" />
          {story.readingTime}
        </span>

        <Link
          href={`/blog/${story.slug}`}
          className={buttonVariants({
            variant: "outline",
            size: "sm",
            className: "gap-1.5 text-xs font-medium border-border",
          })}
        >
          <span>Read Story</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
