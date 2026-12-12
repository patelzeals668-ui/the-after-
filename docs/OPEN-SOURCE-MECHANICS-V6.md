# Four interaction mechanics / V6
## Actual implementation and provenance
- NACRE/Lavanda reference: GSAP ScrollTrigger canvas sequence, using the technique documented in https://gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub/. Original implementation with 48 numbered local WebP frames generated from three existing context photographs using the sharp dependency already present in Next's lockfile. This is a photographic crop/zoom sequence, NOT footage of a real moving product. No AirPods or Ascenta assets. The named AirPods repo returned 404. A canvas photo fallback works even if sharp is unavailable.
- LAST DEPT reference: the SVG hotspot overlay alternative (https://github.com/img-mapper/img-mapper, MIT). Original normalized SVG overlay + accessible HTML controls and hover/focus lighting; actual prototype routes linked. https://github.com/Elfoslav/3d-virtual-store exists but its license could not be confirmed, so no code or assets copied. No 3D room dependency.
- CIEL/Rouge reference: https://github.com/google/model-viewer (Apache-2.0) and https://github.com/scaleflex/cloudimage-360-view. Uses already installed open-source Three.js / React Three Fiber / Drei OrbitControls and GLTF loader rather than adding model-viewer or Cloudimage packages; package registry was unreachable and the existing lockfile is preserved. Original procedural enclosure with material switches, camera presets, zoom, drag rotation; activate on demand. Optional NEXT_PUBLIC_EXPERIENCE_MODEL=/experience/custom.glb supports a supplied appropriately scaled and licensed model (finish controls disabled for custom assets). Default enclosure is illustrative, not photoreal product photography. No imported product assets.
- Halden reference: https://github.com/chrvadala/react-svg-pan-zoom (MIT). Original SVG pan/zoom architecture map with selection, zoom to zones, interactive component states and keyboard-accessible controls. Not seat booking; selected components are local UI state, not stored or submitted. No venue map assets copied.
No claim about the actual implementation details of Ascenta's sites: references were supplied by user. No third-party library source vendored. The four distinct mechanics are implemented using existing locked GSAP, Framer Motion, Three.js, R3F, Drei and native canvas/SVG. This is not a clone of Ascenta.
## Routes
Home has the four experiences in the main flow; /work reuses the showroom; /services reuses the inspector; /industries reuses the map. Existing about, contact, project pages, content, functional concept demos and V5 shared layout retained.
## Local run
npm ci
npm run prepare:experience
npm run lint
npm run typecheck
npm run build
npm run dev
predev/prebuild also generate frames; output lives in ignored public/experience/generated. For production, deploy generated public folder with build. No external asset downloads or API keys.
## Validation
Build/browser execution unavailable in this connector session; npm registry unreachable from sandbox. Verify actual frame generation, scroll forward/back, scrub slider and reduced motion, all four showroom links, activate 3D on desktop/mobile, rotate/presets/zoom/finish, optional model, zoom/pan/reset/selection on map, and existing contact and services. Do not merge before build and browser review. Photorealism depends on original media; the current sequence uses existing photos and default 3D is procedural.
