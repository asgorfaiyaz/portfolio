import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { BlogCard } from "@/components/blog/blog-card";
import Footer from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getAllStories } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Field Notes | Faiyaz.dev",
  description:
    "First-person stories from a self-taught developer's journey, bootcamps, and engineering challenges.",
};

export default function BlogIndexPage() {
  const stories = getAllStories();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8">
          <div className="pb-8">
            <Link
              href="/#blog"
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
                className: "gap-2 text-foreground-muted hover:text-foreground -ml-2.5",
              })}
            >
              <ArrowLeft className="size-4" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="max-w-3xl space-y-4">
            <Badge
              variant="outline"
              className="border-border bg-surface-raised/80 px-3 py-1 text-xs text-foreground-muted"
            >
              <Terminal className="size-3.5 text-foreground-subtle" />
              <span>Field Notes</span>
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Real stories from the build.
            </h1>
            <p className="text-lg text-foreground-muted leading-relaxed">
              Honest notes on learning alone, bootcamp routines, and the bugs
              that made me a better engineer.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story, index) => (
              <BlogCard key={story.slug} story={story} index={index} />
            ))}
          </div>

          <p className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] text-foreground-subtle">
            <BookOpen className="size-3.5" />
            More notes coming as the journey continues.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
