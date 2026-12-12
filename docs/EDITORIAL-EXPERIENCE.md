# THE AFTER / Editorial experience V2

Original art direction: warm paper, olive, charcoal, bronze, physical digital-product models and editorial type. No neon gradients, generic stock-image panels or copied third-party assets on public pages. Existing stock assets remain in the source tree because data types still reference them, but the redesigned routes render original authored SVG concept illustrations instead.

## Scope
- Homepage: scroll-driven 3D camera and chapter copy, native mobile/reduced-motion chapters, services, studio manifesto, process, portfolio, industries and CTA.
- All inner routes: About, Services (keyboard-operable service selector, architecture explorer), Work (filterable original artwork), every dynamic concept detail, Industries, Contact, loading, error, 404.
- Shared navigation, footer, page headers, typography, palette, spacing and route transitions.
- GSAP controls scroll progress and illustration parallax; Framer Motion handles short transitions; Three.js uses demand rendering and offscreen fallback. No new dependencies or externally hosted models.
- Existing service, case-study and industry data and mailto inquiry behavior remain authoritative. No claims about paying clients, real deployments, certifications, or verified outcomes.

## Verification gates (not run in the editing environment)
Use the existing Node version from .nvmrc and execute npm ci, npm run lint, npm run typecheck, npm run build. Test every navigation link, service and industry preselection, case-study route, keyboard menu and enquiry draft. Check desktop viewport heights below 700px, widths 320/390/768/1024/1440, reduced motion, keyboard navigation, WebGL unavailable/context failure, browser console, and GPU performance. Check scrolling at top, middle and bottom of homepage and scroll artwork on inner pages. Verify NEXT_PUBLIC_CONTACT_EMAIL in the deployment configuration.

This is a custom implementation inspired by experience-led studio principles, not a visual replica of Ascenta. Live reference playback, photorealistic custom assets, and browser acceptance remain unverified. Do not deploy or merge before passing the gates.
