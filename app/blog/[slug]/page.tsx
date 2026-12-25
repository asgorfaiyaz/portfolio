import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import Footer from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getAllStories, getStoryBySlug } from "@/lib/blog-data";

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllStories().map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) return { title: "Story Not Found" };
  return { title: `${story.title} | Faiyaz.dev`, description: story.excerpt };
}

async function StoryContent({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const stories = getAllStories();
  const nextStory = stories[(stories.findIndex((s) => s.slug === slug) + 1) % stories.length];

  return (
    <main className="flex-1 pb-12 sm:pb-16">
      <article className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 lg:px-8">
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
            <span>Back to Field Notes</span>
          </Link>
        </div>

        <header className="space-y-6 border-b border-border/60 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant="outline"
              className="border-border bg-surface-raised/80 font-mono text-xs text-foreground-muted"
            >
              <BookOpen className="size-3.5 text-foreground-subtle" />
              <span>{story.category}</span>
            </Badge>
            <span className="font-mono text-xs text-foreground-subtle">
              {story.date}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground-subtle">
              <Clock className="size-3" />
              {story.readingTime}
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.15]">
            {story.title}
          </h1>

          <p className="text-lg text-foreground-muted leading-relaxed">
            {story.excerpt}
          </p>
        </header>

        <div className="mt-10 space-y-6">
          {story.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="text-base text-foreground-muted leading-[1.85]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-xs sm:p-7">
          <p className="font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
            What it taught me
          </p>
          <p className="mt-2 text-base font-medium text-foreground leading-relaxed">
            {story.takeaway}
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-border bg-surface-raised/40 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
              Next story
            </p>
            <p className="text-sm font-semibold text-foreground">
              {nextStory.title}
            </p>
          </div>

          <Link
            href={`/blog/${nextStory.slug}`}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "gap-1.5 border-border font-medium",
            })}
          >
            <span>Read next</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </article>
    </main>
  );
}

export default function StoryPage({ params }: StoryPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 animate-pulse">
            <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 lg:px-8 space-y-6">
              <div className="h-4 w-32 rounded bg-surface-raised" />
              <div className="h-10 w-3/4 rounded bg-surface-raised" />
              <div className="h-64 w-full rounded bg-surface-raised" />
            </div>
          </main>
        }
      >
        <StoryContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
