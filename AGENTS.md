# AGENTS.md: Nicholas Isaiah Portfolio

## Project identity
Personal portfolio website for Nicholas Isaiah, an Informatics Engineering student in Jakarta applying for IT internships (IT Support, Web/Mobile Development, Machine Learning/Data). Audience: recruiters and HR. The full spec is in `PRD.md`. Read it before any task.

## Stack
Next.js (latest stable, App Router) + TypeScript (strict) + Tailwind CSS v4 + Motion (the `motion` / Framer Motion package) + Lenis (smooth scroll) + lucide-react icons. Fonts via `next/font/google`: Geist and Geist Mono. Deploy target: Vercel. No backend and no database.

## Rules
- All user-facing text lives in `/content` (typed objects with `en` and `id` fields). Never hard-code copy inside components.
- Never invent facts, numbers, links, or dates. If data is missing, add `// TODO(nicholas): ...` and show a neutral placeholder. Use only the facts in `PRD.md` section 6.
- Do not publish the phone number or any student/minor faces on the site.
- Design tokens (colors, radius, spacing, durations, easings) live in `app/globals.css` as CSS variables and are referenced through Tailwind. No hard-coded hex values in components.
- Components are small, typed, and reusable. Server Components by default; add `"use client"` only where animation or state needs it.
- Animate only `transform` and `opacity`. Keep every animation under 900 ms, except scroll-linked ones. Respect `prefers-reduced-motion` (see PRD section 4).
- Accessibility: semantic HTML, visible focus ring, alt text on every image, keyboard-reachable navigation, WCAG AA contrast, skip-to-content link.
- Performance: use `next/image`, lazy-load below the fold, no autoplay media, Lighthouse mobile target 90 or higher in all four categories.
- Keep dependencies minimal. Ask before adding any library not listed above.

## Commands
- `npm run dev`, `npm run build`, `npm run lint`, `npx tsc --noEmit`.
- Before finishing any phase: run lint, type check, and build; then verify in the browser at 375, 768, and 1280 px and attach screenshots.

## Workflow
- Use Planning mode for each phase. Produce an Implementation Plan, then wait for approval.
- One phase per session. Commit at the end of each phase with a clear message.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
