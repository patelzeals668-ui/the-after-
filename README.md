# THE AFTER

> Ideas Today • A Better Tomorrow

Multi-page corporate website for THE AFTER, focused on software development, IT consulting, AI automation, and technology engineering.

## Stack

- Next.js 15 App Router and React 19
- TypeScript, Tailwind CSS, and Plus Jakarta Sans / Open Sans
- Framer Motion for page and component interactions
- GSAP with ScrollTrigger for scoped scroll progress
- Three.js, React Three Fiber, and Drei for progressive 3D experiences
- Lucide React for interface icons

## Getting started

Use Node.js 20 or newer and npm.

```bash
npm ci
npm run dev
```

The local site is available at `http://localhost:3000`.

## Verification commands

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run start` serves the latest production build. Production builds can be prerendered and deployed to a supported Next.js hosting environment.

## Routes

- `/` — Company overview and engineering capabilities
- `/about` — Mission, vision, working principles, and methodology
- `/services` — Service details, technology options, and conceptual architecture selector
- `/work` — Clearly labeled illustrative engineering concepts
- `/work/[slug]` — Static case-study concept pages
- `/industries` — Industry context, common challenges, and engineering considerations
- `/contact` — Project-discovery form

## Project structure

```text
app/                    App Router pages, metadata, loading/error/404 states, sitemap, robots
components/layout/      Shared navigation, footer, and page header
components/sections/    Homepage, service explorer, portfolio, and inquiry sections
components/3d/           Lazy-loaded Three.js scenes, static fallback, and error boundary
components/motion/       Framer Motion primitives, route transitions, and GSAP progress
hooks/                   Reduced-motion and WebGL capability hooks
lib/data/                Typed company, service, industry, case-study, and architecture content
lib/content.ts           Backward-compatible content exports
lib/seo.ts               Shared page metadata helper
types/                   Service, case-study, industry, and company models
public/                  Existing brand assets and photography
```

## Environment configuration

Add verified values to an ignored `.env.local` file if you want to configure public site metadata or inquiry email drafting:

- `NEXT_PUBLIC_SITE_URL` — Canonical production origin used by metadata, sitemap, robots, and structured data.
- `NEXT_PUBLIC_CONTACT_EMAIL` — Optional public email address. When configured, the form opens a prefilled `mailto:` draft; the visitor must review and send it.

No email provider or inquiry backend is configured. Without `NEXT_PUBLIC_CONTACT_EMAIL`, the form validates input locally and clearly reports that no inquiry was sent. Do not put credentials in `NEXT_PUBLIC_*` variables.

For production inquiry delivery, add a server-side provider integration with server-side validation, abuse protection/rate limiting, and accurate success/error responses before describing the form as a submission endpoint.

## Content integrity

The sample case studies are illustrative concepts and are not represented as client engagements or shipped projects. They contain no business-impact claims, client names, testimonials, or performance metrics. Existing unverified statistics, endorsements, contact details, and social links were removed from the public site. Add those only after business-owner approval and evidence review.

Industry security and compliance sections describe considerations, not certifications or legal advice. Engagement descriptions are exploratory and do not publish prices or contractual commitments.

## Motion, 3D, and accessibility

- Framer Motion handles UI transitions and filters; GSAP handles a scoped process progress animation.
- 3D scenes load client-side only, cap device pixel ratio, and provide static fallbacks when WebGL is unavailable or fails.
- Motion is reduced when `prefers-reduced-motion` is enabled; key content remains available without animation or WebGL.
- Keyboard focus styles and a skip link are included; page navigation uses semantic links and headings.

## Security and verification notes

Common response security headers are configured in `next.config.mjs`. No public submission API, private credentials, remote image hosts, or unsafe HTML rendering are configured.

ESLint 8 and its current dependency tree retain moderate npm advisories; fixing those automatically would require a major toolchain upgrade. Production dependencies were audited after compatible updates and reported no known vulnerabilities. Lighthouse, assistive-technology, and full viewport/browser testing require a running deployment and are not implied by a successful build.
