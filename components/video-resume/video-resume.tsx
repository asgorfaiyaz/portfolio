"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Captions,
  FileText,
  Pause,
  Play,
  RotateCcw,
  Video,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  formatTime,
  SITE,
  VIDEO_CHAPTERS,
  VIDEO_DURATION,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function VideoResume() {
  const [mode, setMode] = useState<"interactive" | "native">("interactive");
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const lastTick = useRef<number | null>(null);

  // If a recorded MP4 is placed at public/video/video-resume.mp4, play it natively.
  useEffect(() => {
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.onloadedmetadata = () => setMode("native");
    probe.onerror = () => setMode("interactive");
    probe.src = SITE.videoResumePath;
    return () => {
      probe.onloadedmetadata = null;
      probe.onerror = null;
      probe.removeAttribute("src");
      probe.load();
    };
  }, []);

  useEffect(() => {
    if (!isPlaying || mode !== "interactive") {
      lastTick.current = null;
      return;
    }

    let frame = 0;
    const tick = (now: number) => {
      if (lastTick.current !== null) {
        const delta = (now - lastTick.current) / 1000;
        setElapsed((prev) => {
          const next = Math.min(prev + delta, VIDEO_DURATION);
          if (next >= VIDEO_DURATION) setIsPlaying(false);
          return next;
        });
      }
      lastTick.current = now;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lastTick.current = null;
    };
  }, [isPlaying, mode]);

  const activeChapter =
    VIDEO_CHAPTERS.find(
      (chapter) => elapsed >= chapter.start && elapsed < chapter.end,
    ) ?? VIDEO_CHAPTERS[VIDEO_CHAPTERS.length - 1];

  const jumpTo = (start: number) => {
    setElapsed(start);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (elapsed >= VIDEO_DURATION) setElapsed(0);
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      id="video-resume"
      className="border-t border-border/60 py-10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl space-y-4">
            <Badge
              variant="outline"
              className="border-border bg-surface-raised/80 px-3 py-1 text-xs text-foreground-muted"
            >
              <Video className="size-3.5 text-foreground-subtle" />
              <span>07 / Video Resume</span>
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.15]">
              Two minutes, the whole story.
            </h2>

            <p className="text-lg text-foreground-muted leading-relaxed">
              My designation, where I started, what I&apos;ve learned, and
              where I&apos;m headed next — told in under two minutes.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface-raised/70 px-3 py-1 font-mono text-xs text-foreground-muted">
            <span className="size-2 rounded-full bg-status-online" />
            <span>1:50 · Under 2 min</span>
          </span>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Video / Interactive Player */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-border bg-card/60 shadow-xl backdrop-blur-xs">
              {mode === "native" ? (
                <video
                  controls
                  poster="/images/profile-02.JPG"
                  className="aspect-video w-full bg-background object-cover"
                >
                  <source src={SITE.videoResumePath} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              ) : (
                <>
                  {/* Stage */}
                  <div className="relative flex aspect-video flex-col justify-between overflow-hidden bg-background p-5 sm:p-8">
                    <div className="flex items-center justify-between font-mono text-[11px] text-foreground-subtle">
                      <span className="inline-flex items-center gap-2">
                        <Captions className="size-3.5" />
                        <span>Interactive cut · captions on</span>
                      </span>
                      <span>
                        {formatTime(elapsed)} / {formatTime(VIDEO_DURATION)}
                      </span>
                    </div>

                    <div className="grid items-center gap-6 sm:grid-cols-12">
                      <div className="hidden sm:col-span-4 sm:block">
                        <div className="relative aspect-square w-full max-w-44 overflow-hidden rounded-full border border-border bg-surface-raised p-1.5">
                          <div className="relative size-full overflow-hidden rounded-full">
                            <Image
                              src="/images/profile-02.JPG"
                              alt="Portrait of Faiyaz"
                              fill
                              sizes="180px"
                              className="object-cover"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 sm:col-span-8">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-status-online">
                          {activeChapter.label}
                        </p>
                        <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-3xl sm:leading-tight">
                          {activeChapter.caption}
                        </h3>
                        <p className="line-clamp-3 text-xs text-foreground-muted leading-relaxed sm:text-sm">
                          {activeChapter.script}
                        </p>
                      </div>
                    </div>

                    {/* Chapter-segmented progress */}
                    <div className="flex gap-1" aria-hidden="true">
                      {VIDEO_CHAPTERS.map((chapter) => {
                        const span = chapter.end - chapter.start;
                        const fill = Math.max(
                          0,
                          Math.min(1, (elapsed - chapter.start) / span),
                        );
                        return (
                          <div
                            key={chapter.id}
                            className="h-1 flex-1 overflow-hidden rounded-full bg-border-subtle"
                          >
                            <div
                              className="h-full bg-foreground transition-[width] duration-100 ease-linear"
                              style={{ width: `${fill * 100}%` }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-surface-overlay/60 px-4 py-3 sm:px-6">
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={togglePlay}
                        className="gap-2 font-medium"
                        aria-label={isPlaying ? "Pause video resume" : "Play video resume"}
                      >
                        {isPlaying ? (
                          <Pause className="size-3.5" />
                        ) : (
                          <Play className="size-3.5" />
                        )}
                        <span>{isPlaying ? "Pause" : "Play"}</span>
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => {
                          setElapsed(0);
                          setIsPlaying(false);
                        }}
                        aria-label="Restart video resume"
                        className="text-foreground-muted hover:text-foreground"
                      >
                        <RotateCcw className="size-3.5" />
                      </Button>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => setShowTranscript((prev) => !prev)}
                      className="gap-1.5 font-mono text-[11px] text-foreground-muted hover:text-foreground"
                      aria-expanded={showTranscript}
                    >
                      <FileText className="size-3.5" />
                      <span>
                        {showTranscript ? "Hide transcript" : "Full transcript"}
                      </span>
                    </Button>
                  </div>
                </>
              )}
            </div>

            {showTranscript && mode === "interactive" && (
              <div className="mt-4 rounded-2xl border border-border bg-card/60 p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
                  Full spoken script · 1:50
                </p>
                <div className="mt-4 space-y-4">
                  {VIDEO_CHAPTERS.map((chapter) => (
                    <div
                      key={chapter.id}
                      className="border-l border-border pl-4"
                    >
                      <p className="font-mono text-[11px] text-foreground-subtle">
                        {formatTime(chapter.start)} – {formatTime(chapter.end)} ·{" "}
                        {chapter.label}
                      </p>
                      <p className="mt-1 text-sm text-foreground-muted leading-relaxed">
                        {chapter.script}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chapter Navigation */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xs sm:p-6">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  Chapters
                </span>
                <span className="font-mono text-[11px] text-foreground-subtle">
                  0:00 – 1:50
                </span>
              </div>

              <ol className="mt-2 divide-y divide-border-subtle">
                {VIDEO_CHAPTERS.map((chapter) => {
                  const isActive =
                    mode === "interactive" && activeChapter.id === chapter.id;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        disabled={mode === "native"}
                        onClick={() => jumpTo(chapter.start)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default",
                          isActive
                            ? "text-foreground"
                            : "text-foreground-muted hover:text-foreground",
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "size-1.5 rounded-full",
                              isActive
                                ? "bg-status-online"
                                : "bg-foreground-subtle/50",
                            )}
                          />
                          <span className="text-sm font-medium">
                            {chapter.label}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] text-foreground-subtle">
                          {formatTime(chapter.start)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-4 border-t border-border-subtle pt-4">
                <a
                  href={SITE.resumePath}
                  download={SITE.resumeFileName}
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "w-full justify-center gap-2 border-border font-medium",
                  })}
                >
                  Prefer paper? Download resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VideoResume;
