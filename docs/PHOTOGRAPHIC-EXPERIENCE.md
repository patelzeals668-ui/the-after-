# THE AFTER / Photographic experience V3

This branch includes the full site-wide V2 layout (main contained only V2's first tree), then replaces all rendered procedural 3D/cartoon/vector concept art with curated photographs already present in public/images. It deliberately excludes ai.jpg (artificial AI illustration) and meeting.jpg (staged high-five). Existing unused scene and illustration source files are retained for history and potential future use; they are not imported by the public-facing routes.

- Three full-width photographic chapters on the homepage, with native scrolling and restrained scroll-linked image movement, not a pinned cartoon scene.
- Real-world photo treatments on page headers, services, industry sections, work and concept detail, about and delivery process.
- Photography is used as context, not as evidence of THE AFTER's staff, premises, clients, deployed software or results.
- No added packages, remote image hosts or generated image assets. Next Image uses the existing local photographs.
- Original brand name and service/industry/case-study data, contact query parameters and email-draft workflow retained.
- Reduced-motion and small-screen users receive static photographs and ordinary native scrolling.

## Before release
Confirm the existing photo assets' commercial usage rights and provenance; repository README did not include complete image credits. Replace illustrative photos with approved genuine team, product screenshots, client-approved project photographs or footage when available. Do not represent stock/context photography as actual THE AFTER work.

Run npm ci, npm run lint, npm run typecheck, npm run build, npm run dev. Inspect all routes and query selections, mobile navigation, keyboard access, reduced motion, desktop scrolling and actual image crops. Verify photo contrast over all viewports and configure NEXT_PUBLIC_CONTACT_EMAIL. The editing environment did not run a local build or browser acceptance test. No photorealistic custom assets or video were created. Do not deploy before verification.
