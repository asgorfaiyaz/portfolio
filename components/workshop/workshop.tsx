"use client";

import { useEffect, useRef, useState } from "react";
import { Clapperboard, Code2, Cpu, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/lib/site-data";

interface OutputLine {
  id: number;
  kind: "command" | "text" | "accent";
  text: string;
}

const COMMANDS = [
  "help",
  "whoami",
  "stack",
  "now",
  "projects",
  "journey",
  "contact",
  "clear",
];

const INTRO: OutputLine[] = [
  {
    id: 0,
    kind: "accent",
    text: "faiyaz.dev workshop v1.0 — type a command or tap one below.",
  },
  { id: 1, kind: "text", text: "Try: whoami · stack · now · projects · contact" },
];

function respond(command: string): OutputLine[] {
  const cmd = command.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return COMMANDS.map((name) => ({
        id: Math.random(),
        kind: "text" as const,
        text: `${name.padEnd(10, " ")} ${
          {
            help: "list available commands",
            whoami: "who I am and what I do",
            stack: "core technologies I build with",
            now: "what I'm building, learning, and watching",
            projects: "shipped work and where to find it",
            journey: "the short version of my path",
            contact: "how to reach me directly",
            clear: "reset this terminal",
          }[name]
        }`,
      }));
    case "whoami":
      return [
        {
          id: Math.random(),
          kind: "text",
          text: `${SITE.name} — ${SITE.designation} (${SITE.subtitle})`,
        },
        {
          id: Math.random(),
          kind: "text",
          text: "TypeScript-first developer who likes owning features from schema to screen.",
        },
      ];
    case "stack":
      return [
        { id: Math.random(), kind: "text", text: "Frontend  : TypeScript, React, Next.js, Tailwind CSS" },
        { id: Math.random(), kind: "text", text: "Backend   : Node.js, Express, REST APIs, Stripe" },
        { id: Math.random(), kind: "text", text: "Data      : PostgreSQL, MongoDB, Drizzle ORM" },
        { id: Math.random(), kind: "text", text: "Auth/Tools: Better Auth, Clerk, Git, Docker (learning)" },
      ];
    case "now":
      return [
        { id: Math.random(), kind: "text", text: "Building  : multi-vendor platforms, role-based APIs, payment flows" },
        { id: Math.random(), kind: "text", text: "Learning  : Docker, RAG, LangChain, AI agents (Batch 8)" },
        { id: Math.random(), kind: "text", text: "Watching  : movies & TV series — also how I sharpened my English" },
      ];
    case "projects":
      return [
        { id: Math.random(), kind: "text", text: "01 PizzaHub       — multi-vendor ordering + Stripe (/projects/pizzahub)" },
        { id: Math.random(), kind: "text", text: "02 EventHive      — PostgreSQL booking API (/projects/eventhive)" },
        { id: Math.random(), kind: "text", text: "03 Elevate Social — community event platform (/projects/elevate-social)" },
      ];
    case "journey":
      return [
        { id: Math.random(), kind: "text", text: "2024–25  self-taught year: JavaScript fundamentals & small projects" },
        { id: Math.random(), kind: "text", text: "2025–26  Programming Hero Batch 14: Full-Stack MERN + 8 contests" },
        { id: Math.random(), kind: "text", text: "2026     Programming Hero Batch 8: AI Engineering (in progress)" },
        { id: Math.random(), kind: "text", text: "Now      shipping daily, looking for my first full-time team" },
      ];
    case "contact":
      return [
        { id: Math.random(), kind: "text", text: `Email    : ${SITE.email}` },
        { id: Math.random(), kind: "text", text: `Phone    : ${SITE.phone}` },
        { id: Math.random(), kind: "text", text: "WhatsApp : available at the same number" },
        { id: Math.random(), kind: "text", text: "Resume   : /resume.pdf (one click to download)" },
      ];
    case "clear":
      return [];
    default:
      return [
        {
          id: Math.random(),
          kind: "text",
          text: `command not found: ${command}. Type 'help' to see what works here.`,
        },
      ];
  }
}

const CURRENTLY = [
  {
    icon: Code2,
    label: "Building",
    value: "End-to-end products with auth, roles, and payments",
    detail: "PizzaHub · EventHive · Elevate Social",
  },
  {
    icon: Cpu,
    label: "Learning",
    value: "Docker, RAG, LangChain and AI agents",
    detail: "Programming Hero Batch 8 · TypeScript-based",
  },
  {
    icon: Clapperboard,
    label: "Off the clock",
    value: "Movies and TV series",
    detail: "Also how I became fluent and articulate in English",
  },
];

export function Workshop() {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<OutputLine[]>(INTRO);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(INTRO.length);

  useEffect(() => {
    const node = outputRef.current;
    if (node) {
      node.scrollTop = node.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const command = raw.trim();
    if (!command) return;

    const commandLine: OutputLine = {
      id: nextId.current++,
      kind: "command",
      text: `~ ${command}`,
    };
    const result = respond(command).map((line) => ({
      ...line,
      id: nextId.current++,
    }));

    setLines((prev) =>
      command.toLowerCase() === "clear" ? [] : [...prev, commandLine, ...result],
    );
    setHistory((prev) => [command, ...prev]);
    setHistoryIndex(-1);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === "ArrowUp" && history.length > 0) {
      e.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown" && historyIndex >= 0) {
      e.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(next >= 0 ? history[next] : "");
    }
  };

  return (
    <section id="workshop" className="border-t border-border/60 py-10 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <Badge
            variant="outline"
            className="border-border bg-surface-raised/80 px-3 py-1 text-xs text-foreground-muted"
          >
            <Terminal className="size-3.5 text-foreground-subtle" />
            <span>06 / The Workshop</span>
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.15]">
            Skip the small talk. Open the terminal.
          </h2>

          <p className="text-lg text-foreground-muted leading-relaxed">
            A tiny interactive corner of my portfolio — ask it who I am, what I
            build, or what I&apos;m learning right now.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Interactive Terminal */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-xs lg:col-span-7">
            <div className="flex items-center justify-between border-b border-border-subtle bg-surface-overlay/80 px-4 py-3 font-mono text-xs text-foreground-subtle">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-foreground-subtle/30" />
                <span className="size-2 rounded-full bg-foreground-subtle/30" />
                <span className="size-2 rounded-full bg-foreground-subtle/30" />
              </div>
              <span className="text-[11px]">{SITE.brand}/~/workshop</span>
              <Terminal className="size-3.5 text-foreground-subtle/50" />
            </div>

            <div
              ref={outputRef}
              aria-live="polite"
              className="h-64 overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:h-72 sm:p-6 sm:text-[13px]"
            >
              {lines.map((line) => (
                <p
                  key={line.id}
                  className={
                    line.kind === "command"
                      ? "mt-3 font-semibold text-foreground first:mt-0"
                      : line.kind === "accent"
                      ? "text-status-online"
                      : "whitespace-pre-wrap text-foreground-muted"
                  }
                >
                  {line.text}
                </p>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-t border-border-subtle bg-surface-raised/50 px-4 py-3 sm:px-5"
            >
              <label htmlFor="workshop-input" className="font-mono text-xs text-status-online">
                &gt;
              </label>
              <input
                id="workshop-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command..."
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent font-mono text-xs text-foreground placeholder:text-foreground-subtle/50 outline-none sm:text-[13px]"
              />
              <button
                type="submit"
                className="rounded-md border border-border px-2.5 py-1 font-mono text-[11px] text-foreground-muted transition-colors hover:border-border-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                run
              </button>
            </form>

            <div className="flex flex-wrap gap-1.5 border-t border-border-subtle px-4 py-3 sm:px-5">
              {COMMANDS.map((command) => (
                <button
                  key={command}
                  type="button"
                  onClick={() => runCommand(command)}
                  className="rounded-md border border-border-subtle bg-surface-raised/70 px-2.5 py-1 font-mono text-[11px] text-foreground-muted transition-colors hover:border-border-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {command}
                </button>
              ))}
            </div>
          </div>

          {/* Currently Triptych */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {CURRENTLY.map(({ icon: Icon, label, value, detail }) => (
              <div
                key={label}
                className="flex flex-1 items-start gap-4 rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xs"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-surface-raised text-foreground-subtle">
                  <Icon className="size-4" />
                </span>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-foreground leading-snug">
                    {value}
                  </p>
                  <p className="text-xs text-foreground-muted leading-relaxed">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Workshop;
