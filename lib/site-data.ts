export const SITE = {
  name: "Asgor Faiyaz",
  shortName: "Faiyaz",
  brand: "faiyaz.dev",
  designation: "Full Stack Developer",
  subtitle: "MERN & PERN · TypeScript",
  email: "asgorfaiyaz@gmail.com",
  phone: "01889445355",
  telUri: "tel:+8801889445355",
  whatsappUri: "https://wa.me/8801889445355",
  resumePath: "/resume.pdf",
  resumeFileName: "Asgor-Faiyaz-Resume.pdf",
  // Drop a recorded under-2-minute video here to replace the interactive cut.
  videoResumePath: "/video/video-resume.mp4",
  location: "Bangladesh · Remote-friendly",
} as const;

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "x" | "youtube";
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/asgorfaiyaz",
    handle: "@asgorfaiyaz",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/asgorfaiyaz",
    handle: "in/asgorfaiyaz",
    icon: "linkedin",
  },
  {
    label: "X / Twitter",
    href: "https://x.com/asgorfaiyaz",
    handle: "@asgorfaiyaz",
    icon: "x",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/asgorfaiyaz",
    handle: "@asgorfaiyaz",
    icon: "youtube",
  },
];

export interface VideoChapter {
  id: string;
  label: string;
  start: number;
  end: number;
  caption: string;
  script: string;
}

/** Total runtime: 110 seconds (1:50) — under the 2-minute limit. */
export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: "designation",
    label: "Designation",
    start: 0,
    end: 10,
    caption: "Full Stack Developer — MERN & PERN, TypeScript.",
    script:
      "Hi, I'm Asgor Faiyaz, a Full Stack Developer working with TypeScript across the MERN and PERN stacks — React and Next.js on the front, Express and Node on the back.",
  },
  {
    id: "journey",
    label: "My journey · 30s",
    start: 10,
    end: 40,
    caption: "Self-taught first. Two bootcamps second. Building ever since.",
    script:
      "I started with a year of self-teaching from free tutorials, getting my JavaScript fundamentals solid through small projects. Then I joined Programming Hero's Full-Stack Web Development bootcamp, Batch 14: five months of intensive MERN work, hands-on projects, and eight problem-solving contests. I'm now in Batch 8, Next Level Software Development with AI Engineering, learning PostgreSQL, Drizzle, Docker, RAG, and AI agents. Along the way I've shipped full-stack products with authentication, role-based dashboards, and Stripe payments — and I practice 10 to 12 hours a day.",
  },
  {
    id: "learned",
    label: "What I've learned",
    start: 40,
    end: 75,
    caption: "End-to-end type safety, secure payments, and atomic data.",
    script:
      "The biggest lesson is that working software is built on boring fundamentals done carefully. I've learned to keep types consistent from the database schema all the way to React components, to never trust the client with privileged actions — like verifying Stripe webhooks with HMAC signatures and idempotency checks — and to keep inventory and bookings consistent with database transactions. Just as important, I've learned how to learn quickly on my own and to show up every day.",
  },
  {
    id: "future",
    label: "What's next",
    start: 75,
    end: 105,
    caption: "Docker, RAG, LangChain, AI agents — and a real engineering team.",
    script:
      "Next I'm going deeper on Docker and containerized deployments, RAG pipelines, LangChain, and production AI agents on top of the TypeScript backend skills I already have. I'm also looking for my first full-time role, full-stack or backend, where I can contribute from day one and grow alongside an experienced team.",
  },
  {
    id: "connect",
    label: "Let's connect",
    start: 105,
    end: 110,
    caption: "Open to full-time roles and collaborations. Reach out anytime.",
    script:
      "If that sounds like the kind of developer you want on your team, I'd love to talk. Thanks for watching.",
  },
];

export const VIDEO_DURATION = VIDEO_CHAPTERS[VIDEO_CHAPTERS.length - 1].end;

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}
