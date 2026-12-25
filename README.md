# Faiyaz.dev — Full Stack Developer Portfolio

A responsive, dark-mode-first portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Base UI**.

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Sections

| Anchor | Content |
| --- | --- |
| `#home` | Designation, portrait, hero CTAs (Download Resume / View PDF), social links |
| `#about` | Programming journey, type of work enjoyed, hobbies, personality |
| `#skills` | Categorized stack with brand icons and graphical depth meters |
| `#journey` | Education & training, independent experience, and availability |
| `#projects` | 3 project cards with images and `/projects/[slug]` case studies |
| `#blog` | 3 first-person field-note stories with `/blog/[slug]` article pages |
| `#workshop` | Unique interactive terminal ("The Workshop") with commands and a "Currently" panel |
| `#video-resume` | 1:50 video resume player with chapters, captions, and full transcript |
| `#contact` | Email, phone, WhatsApp, copy buttons, and inquiry form |

## Customising content

- **Personal details, social links, resume path, and video resume script**: `lib/site-data.ts`
- **Social profile URLs**: `SOCIAL_LINKS` in `lib/site-data.ts` (GitHub, LinkedIn, X/Twitter, YouTube). Update the handles if any profile differs.
- **Resume PDF**: replace `public/resume.pdf`. The navbar, hero, mobile drawer, and video resume section all point to this file with a one-click download.
- **Video resume (under 2 minutes)**:
  - By default the portfolio plays an **interactive 1:50 captioned cut** (designation → 30-second work journey → what I've learned → future plans) with a full spoken transcript and clickable chapters.
  - To use your own recorded clip, place an MP4 at `public/video/video-resume.mp4`. The player detects it automatically and switches to a native `<video>` player with `public/images/profile-02.JPG` as the poster.
  - Update the chapter labels, captions, and script in `VIDEO_CHAPTERS` inside `lib/site-data.ts` if your recording changes.
- **Projects**: `lib/projects-data.ts` (includes stack architecture, challenges & solutions, and future plans shown on detail pages).
- **Blog stories**: `lib/blog-data.ts` (first-person stories with full article text).
- **Skills and depth meters**: `components/skills/skills.tsx`.
- **Education and experience**: `components/journey/journey.tsx`.

## Design system

"Engineered Obsidian" — strictly dark mode, OKLCH stepped surface elevation, hairline borders, high-contrast typography, and a single semantic emerald status color. No gradients or decorative multicolor glows. Follow the Base UI button convention in `PROJECT_HISTORY.md` (`buttonVariants` directly on `<Link>`, never `<Button asChild>`).
