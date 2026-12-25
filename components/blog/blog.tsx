import { BookOpen, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlogCard } from "./blog-card";
import { getAllStories } from "@/lib/blog-data";

export function Blog() {
  const stories = getAllStories();

  return (
    <section id="blog" className="border-t border-border/60 py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <Badge
            variant="outline"
            className="border-border bg-surface-raised/80 px-3 py-1 text-xs text-foreground-muted"
          >
            <Terminal className="size-3.5 text-foreground-subtle" />
            <span>05 / Field Notes</span>
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.15]">
            Real stories from the build.
          </h2>

          <p className="text-lg text-foreground-muted leading-relaxed">
            Not tutorials — actual moments from learning alone, bootcamps, and
            the bugs that changed how I engineer.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, index) => (
            <BlogCard key={story.slug} story={story} index={index} />
          ))}
        </div>

        <p className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-foreground-subtle">
          <BookOpen className="size-3.5" />
          Written in first person, straight from the journey.
        </p>
      </div>
    </section>
  );
}

export default Blog;
