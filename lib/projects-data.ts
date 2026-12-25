export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  stackBadge: string;
  featured: boolean;
  year: string;
  role: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  architecture: {
    frontend: string[];
    backend: string[];
    database: string[];
    authAndPayments: string[];
  };
  keyFeatures: string[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  futurePlans: string[];
}

export const PROJECTS_DATA: Project[] = [
  // Append these inside the PROJECTS_DATA array (after the existing entries).

  {
    slug: "pizzahub",
    title: "PizzaHub",
    tagline: "Multi-Vendor Pizza Ordering Platform with Stripe Payments",
    summary:
      "A full-stack, multi-vendor pizza ordering platform where customers browse local kitchens, vendors manage menus and orders, and admins moderate the platform, with Stripe payments and role-based dashboards.",
    description:
      "PizzaHub is a multi-vendor ordering platform built with Next.js, an Express API, and MongoDB. It features Better Auth (email/password + Google) with customer, vendor, and admin roles, server-side search, filtering, sorting and pagination, MongoDB aggregation pipelines, and securely verified Stripe webhooks for vendor plan upgrades, all wrapped in a responsive, animated UI with dark mode.",
    stackBadge: "Next.js + Express + MongoDB",
    featured: true,
    year: "2026",
    role: "Full Stack Developer",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Zod",
      "Tailwind CSS",
      "shadcn/ui",
      "React Hook Form",
      "Motion",
    ],
    liveUrl: "https://pizzahub-asgorfaiyaz.vercel.app",
    githubUrl: "https://github.com/asgorfaiyaz/pizzahub",
    image: "/images/projects/pizzahub.png",
    architecture: {
      frontend: [
        "Next.js App Router with React and TypeScript, using the React Compiler",
        "Tailwind CSS, shadcn/ui, and Base UI for a responsive component system with dark mode via next-themes",
        "React Hook Form with Zod resolvers for validated forms; Sonner for toast feedback",
        "Motion for page and component animations",
        "Role-based dashboards for customers, vendors, and admins guarded at the edge proxy and in layouts",
      ],
      backend: [
        "Express.js REST API (ES Modules, TypeScript) versioned under /api/v1",
        "Role middleware (requireVendor, requireAdmin) protecting vendor and admin routes",
        "Zod-validated query parameters powering server-side search, filtering, sorting, and pagination",
        "Stripe Checkout sessions and a signature-verified webhook endpoint",
      ],
      database: [
        "MongoDB with the native driver",
        "Aggregation pipelines ($match, $lookup, $unwind, $project, $sort, $skip/$limit) joining menu items with vendor profiles",
        "Dashboard statistics computed efficiently in single aggregation queries",
      ],
      authAndPayments: [
        "Better Auth with email/password and Google OAuth, plus customer, vendor, and admin roles",
        "Admin block/unblock with instant session revocation",
        "Stripe Checkout for the vendor Free-to-Premium upgrade, with HMAC-SHA256 webhook verification and idempotency checks",
      ],
    },
    keyFeatures: [
      "Role-Based Dashboards: Separate experiences for customers (orders, profile), vendors (menu, orders, subscription), and admins (users, moderation, transactions)",
      "Menu Discovery: Live search, category/location filters, sorting, and pagination with item detail pages and related items",
      "Vendor Tools: Menu CRUD with ImgBB image uploads, order accept/reject, editable restaurant info, and a Free plan (3 active items) with Premium upgrade",
      "Admin Moderation: User search and role filters, block/unblock, menu approve/reject/deactivate, and a read-only transaction ledger",
      "Secure Payments: Plan upgrades happen only through verified Stripe webhooks, never through frontend trust",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Ensuring vendor plan upgrades can't be spoofed from the client and that webhook retries don't apply an upgrade twice.",
        solution:
          "Verified Stripe's HMAC-SHA256 signature against the raw request payload and added idempotency checks, so subscription changes are applied only from trusted webhook events.",
      },
      {
        challenge:
          "Enforcing three distinct roles consistently across the UI and API without leaking protected routes or data.",
        solution:
          "Layered the checks: edge proxy and layout guards on the Next.js client, plus requireVendor and requireAdmin middleware on the Express API, with instant session revocation when an admin blocks a user.",
      },
      {
        challenge:
          "Listing menu items together with vendor details and dashboard stats without multiple round trips.",
        solution:
          "Used MongoDB aggregation pipelines with $lookup and $unwind to join collections and compute stats in a single query, paired with server-side pagination.",
      },
    ],
    futurePlans: [
      "Add real-time order updates with WebSockets or Server-Sent Events so vendors see incoming orders without refreshing.",
      "Introduce customer reviews and a rating system that feeds into vendor discovery and search ranking.",
      "Expand Stripe support to split payments between the platform and vendors, with a full payout ledger.",
      "Add automated tests for webhook idempotency and role boundaries, plus containerized local setup with Docker Compose.",
    ],
  },
  {
    slug: "eventhive",
    title: "EventHive",
    tagline: "Event Management & Ticket Booking REST API",
    summary:
      "A modular REST API for community events and ticket booking with role-based accounts, event search, seat inventory, atomic reservations, booking history, and cancellation, built on raw parameterized SQL.",
    description:
      "EventHive is a backend REST API built with Express 5, TypeScript, and PostgreSQL using the native pg driver with no ORM. It follows a feature-based layered architecture (route, controller, service, repository) with Zod validation, JWT authentication, bcrypt password hashing, and a centralized error handler. Seat inventory and bookings are kept consistent using database transactions.",
    stackBadge: "Express 5 + PostgreSQL",
    featured: true,
    year: "2026",
    role: "Backend Developer",
    tags: [
      "TypeScript",
      "Express 5",
      "PostgreSQL",
      "pg",
      "Raw SQL",
      "JWT",
      "bcrypt",
      "Zod",
      "REST API",
    ],
    liveUrl: "https://event-hive-asgorfaiyaz.onrender.com/api/v1",
    githubUrl: "https://github.com/asgorfaiyaz/event-hive",
    image: "/images/projects/eventhive.png",
    architecture: {
      frontend: [
        "API-first project with no bundled UI; consumable by any client",
        "Consistent JSON contract with success/message/data envelopes and snake_case keys",
        "Validation errors returned with per-field messages for easy form integration",
      ],
      backend: [
        "Express 5 with a feature-based layered architecture: route → controller → service → repository",
        "Zod schemas validating request bodies, query params, and positive-integer path ids",
        "Custom AppError class with a centralized error-handling middleware",
        "Role-aware route protection for organizer-only and owner-only operations",
      ],
      database: [
        "PostgreSQL via the native pg Pool with raw parameterized SQL (no ORM)",
        "Users, events, and bookings tables created on startup through initDB()",
        "Transactions keeping seat decrements and booking inserts atomic; cascade deletes for cancelled bookings",
      ],
      authAndPayments: [
        "JWT authentication accepting both Bearer and raw Authorization header formats",
        "bcrypt password hashing with 10 salt rounds",
        "Attendee and organizer roles; organizer_id always derived from the token, never the request body",
      ],
    },
    keyFeatures: [
      "Role-Based Accounts: Attendee and organizer roles with 401/403 handling for missing, invalid, or insufficient credentials",
      "Event Management: Organizers create, update, and delete their own events; public listing with case-insensitive search by title or description",
      "Atomic Ticket Booking: Seat checks, price calculation, seat decrement, and booking insert in a single transaction",
      "Booking History & Cancellation: Users view their own bookings and cancel before the event starts, returning seats to inventory",
      "Business Rule Guards: No self-booking, no booking past events, no deleting events with confirmed bookings, and no reducing seats below tickets sold",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Preventing overbooking and inconsistent seat counts when tickets are booked or cancelled.",
        solution:
          "Wrapped the seat update and booking insert (and the cancel status change with seat return) in single database transactions so inventory and bookings never drift apart.",
      },
      {
        challenge:
          "Keeping available seats accurate when an organizer changes total capacity after tickets are sold.",
        solution:
          "Recomputed available_seats as the new total minus confirmed tickets sold, and rejected updates where the new total falls below tickets already sold.",
      },
      {
        challenge:
          "Keeping the codebase maintainable without an ORM while avoiding SQL injection.",
        solution:
          "Isolated all raw parameterized SQL in a repository layer, with services handling business rules and Zod validating input before it reaches the database.",
      },
    ],
    futurePlans: [
      "Add row-level locking (SELECT ... FOR UPDATE) to make concurrent seat reservations safe under heavy traffic.",
      "Introduce payment provider integration and a refund workflow tied to booking cancellation.",
      "Publish OpenAPI documentation and an SDK-ready contract for frontend consumers.",
      "Add integration tests covering transaction rollbacks, capacity edits, and role-based authorization.",
    ],
  },
  {
    slug: "elevate-social",
    title: "Elevate Social",
    tagline: "Community Event Platform for Local Service Activities",
    summary:
      "A community platform where people discover, join, and organize local service events, with public browsing, account-based joining, and a private event management page.",
    description:
      "Elevate Social helps people organize and join local service activities. Visitors can browse and filter upcoming events and view details without signing in, while signed-in users can join events, see their joined events, and create, edit, and delete the events they organize. It connects to a separate events API and authentication service and supports light and dark themes.",
    stackBadge: "Next.js + Events API",
    featured: false,
    year: "2026",
    role: "Frontend Developer",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Authentication",
      "REST API",
      "Dark Mode",
    ],
    liveUrl: "https://elevate-social-asgorfaiyaz.vercel.app",
    githubUrl: "https://github.com/asgorfaiyaz/elevate-social",
    image: "/images/projects/elevate-social.png",
    architecture: {
      frontend: [
        "Next.js application running locally on port 3000 and deployed on Vercel",
        "Public event browsing and detail pages accessible without authentication",
        "Private management page for creating, editing, and deleting organized events",
        "Light and dark theme switching",
      ],
      backend: [
        "Consumes a separate events API for listing, joining, and managing events",
        "Environment-based configuration through .env.local, with no secrets committed",
      ],
      database: [
        "Event and membership data persisted by the external events API",
        "Joined-event state fetched per user to show participation status",
      ],
      authAndPayments: [
        "Account creation and sign-in handled by a separate authentication service",
        "Joining events and managing organized events require a signed-in user",
      ],
    },
    keyFeatures: [
      "Event Discovery: Browse upcoming events and filter by title or event type",
      "Open Event Details: View full event information without signing in",
      "Join & Track: Join events, see whether you've joined, and review your joined events",
      "Organizer Tools: Create, edit, and delete your own events from a private management page",
      "Readable Dates & Themes: Human-friendly event dates, recent upcoming events, and light/dark mode",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Balancing open discovery with account-only actions so visitors can explore events but only members can join or manage them.",
        solution:
          "Kept event listings and details public while gating joining and the management page behind authentication, showing each user's joined status on event pages.",
      },
      {
        challenge:
          "Working with a decoupled events API and auth service while keeping the frontend portable and secure.",
        solution:
          "Moved service URLs and credentials into environment variables in .env.local so the app runs locally and on Vercel without committing secrets.",
      },
    ],
    futurePlans: [
      "Add an event calendar view and reminders so members do not miss service activities they joined.",
      "Support waitlists when an event reaches capacity, with automatic promotion on cancellation.",
      "Introduce organizer analytics: attendance trends, repeat members, and event categorization insights.",
      "Move to a unified API contract with typed client generation and optimistic join state.",
    ],
  },
];

export function getAllProjects(): Project[] {
  return PROJECTS_DATA;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS_DATA.find((p) => p.slug === slug);
}
