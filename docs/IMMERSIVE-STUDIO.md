# THE AFTER — Engineering Studio

Original homepage art direction inspired by experience-led product showrooms, not a reproduction of an agency or client website. The exploded system is a conceptual visual explanation, not a real deployment or product rendering.

- Existing service data, routes, case studies and contact form remain authoritative.
- The homepage offers six business goals, a responsive procedural 3D system model with selectable layers, assemble/explode and rotation controls, plus service-specific enquiry links.
- React Three Fiber owns scene rendering, Framer Motion owns text transitions, GSAP owns the scroll progress indicator and scroll-led project journey. No new runtime dependencies or external models.
- Static SVG fallback for reduced motion, absent WebGL, scene errors and offscreen scenes. On-demand WebGL rendering stops after transitions settle. No live rendering is necessary to read or use service links.
- The existing service pages, contact workflow and concept labels are preserved. No new client claims.

## Acceptance checks (not yet executed)
1. Node version per .nvmrc: npm ci; npm run lint; npm run typecheck; npm run build.
2. Run npm run dev and inspect homepage at 1440, 1024, 768, 390 and 320px widths; no horizontal overflow.
3. Select each of six goals; highlighted layer, outcome and links match; verify service detail and contact preselection.
4. Test assemble/explode, rotation, scroll indicator, keyboard focus, mobile touch, reduced-motion and WebGL-disabled fallbacks.
5. Check browser console, GPU frame time, accessibility, and all original routes. Configure NEXT_PUBLIC_CONTACT_EMAIL before relying on the existing email-based enquiry workflow.
6. Do not merge until visual and build acceptance passes.
