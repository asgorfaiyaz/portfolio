export interface BlogStory {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  category: string;
  excerpt: string;
  paragraphs: string[];
  takeaway: string;
}

export const BLOG_STORIES: BlogStory[] = [
  {
    slug: "the-year-i-learned-to-learn-alone",
    title: "The year I learned to learn alone",
    date: "March 2026",
    readingTime: "4 min read",
    category: "Journey",
    excerpt:
      "Before any bootcamp, there was one year of free tutorials, broken code, and a habit I still rely on every day.",
    paragraphs: [
      "My programming journey did not begin in a classroom. It began with a laptop, a slow internet connection, and a playlist of free YouTube tutorials. Web Dev Simplified and JavaScript Mastery were my first teachers. I did not know what a bootcamp was, and I did not have a mentor to ask when something broke at midnight.",
      "That first year was mostly small projects: a to-do list that grew features I did not need, a weather app that taught me how to handle a failed API call, and interfaces I rebuilt three times because the layout looked wrong on my phone. Every rebuild taught me something a tutorial could not — how to read an error message patiently instead of panicking.",
      "The hardest part was not the syntax. It was the silence. When you learn alone, nobody tells you whether you are 'ready' for the next topic. I had to build my own signal: if I could explain a concept in plain language and use it in a small project without copying, it was mine. If not, I went back.",
      "Looking back, that year gave me the most valuable skill in my stack. Frameworks change, APIs get deprecated, and new tools appear every month. Knowing how to teach myself quickly, without someone standing over my shoulder, is what lets me pick up Drizzle, Better Auth, or a new Stripe flow and ship with it in a week.",
    ],
    takeaway:
      "Learning alone is not a detour. It is the skill that makes every later bootcamp, team, and codebase easier to enter.",
  },
  {
    slug: "five-months-eight-contests-one-direction",
    title: "Five months, eight contests, one direction",
    date: "July 2026",
    readingTime: "4 min read",
    category: "Bootcamp",
    excerpt:
      "What Batch 14 at Programming Hero actually changed — not the certificates, but the daily rhythm of shipping.",
    paragraphs: [
      "After a year of self-teaching, I joined Programming Hero's Full-Stack Web Development program, Batch 14. Five months of intensive MERN training sounds like a syllabus on paper. In practice, it was a daily routine of building, breaking, debugging, and reviewing other people's code alongside people who were just as tired and just as determined.",
      "The eight problem-solving contests were the part I did not expect to enjoy so much. Timed problems strip away the comfort of browsing documentation for an hour. They force you to think clearly under pressure, write a first working solution, and then improve it. I remember finishing a contest with a solution that passed every test but was ugly — and spending the next morning refactoring it anyway.",
      "Team projects taught a different lesson. Working with others meant my code had to be readable before it was clever. Naming things well, keeping components small, and writing API contracts that another person could consume without a long meeting mattered more than any single clever line I wrote.",
      "By the end of Batch 14, I had a direction: I want to build complete products, from the database schema to the last pixel of the interface. That is why I moved on to Batch 8, Next Level Software Development with AI Engineering, where I am adding TypeScript depth, PostgreSQL, Drizzle, Docker, RAG, and agents to that foundation.",
    ],
    takeaway:
      "Consistency beats intensity. Ten to twelve hours a day is only useful because it happens day after day, not because any single day is heroic.",
  },
  {
    slug: "the-stripe-webhook-that-would-not-upgrade-a-vendor",
    title: "The Stripe webhook that wouldn't upgrade a vendor",
    date: "October 2026",
    readingTime: "5 min read",
    category: "Engineering",
    excerpt:
      "A real bug in PizzaHub that taught me why 'it works on my machine' is not the same as a trustworthy payment flow.",
    paragraphs: [
      "In PizzaHub, a multi-vendor pizza ordering platform, vendors on the Free plan can list three active menu items and upgrade to Premium through Stripe Checkout. The first version worked perfectly in manual testing: click upgrade, pay, return to the dashboard, see the Premium badge. Then I asked myself a question that changed the design: what stops someone from sending a fake request that flips their own plan?",
      "Nothing, as it turned out. If the frontend could tell the API 'this vendor is now Premium,' the whole billing model was a suggestion rather than a rule. I moved plan changes behind a Stripe webhook, verified with HMAC-SHA256 against the raw request body, and added an idempotency check so Stripe's automatic retries could never apply the same upgrade twice.",
      "Debugging that webhook locally was its own story. Signatures failed because I was parsing the body before verifying it, which changes the bytes Stripe signed. I spent an evening comparing raw payloads and signatures until I understood why the order of those two operations matters. That single evening taught me more about web security than a chapter of documentation ever did.",
      "The same mindset carried into role-based access. Customers, vendors, and admins share one app, so I layered the guards: edge and layout checks in Next.js, plus requireVendor and requireAdmin middleware on the Express API, with instant session revocation when an admin blocks a user. I also used MongoDB aggregation pipelines with $lookup to load menu items and vendor details in one query instead of a chain of round trips.",
      "Shipping a feature is one thing. Making it resilient to retries, spoofed requests, and three different roles at once is what turns a demo into software someone can trust with money.",
    ],
    takeaway:
      "Never let the client decide what is privileged. Verify at the boundary, make repeated events safe, and let the database do the heavy lifting.",
  },
];

export function getAllStories(): BlogStory[] {
  return BLOG_STORIES;
}

export function getStoryBySlug(slug: string): BlogStory | undefined {
  return BLOG_STORIES.find((story) => story.slug === slug);
}
