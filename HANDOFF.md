# InvestoXpert frontend assignment — T3 Code handoff

## Objective and requirements

Tanisha Chaudhary at InvestoXpert assigned a two-day frontend technical round. Recreate the **Homepage** frame in the supplied Figma (not the alternate header concepts). The expected result is a working, visually accurate desktop/tablet/mobile homepage using Next.js App Router, TypeScript, JavaScript as applicable, and Tailwind CSS. Provide a GitHub repository and README with setup and an explanation of SSR and implementation. The candidate specifically requested source images, text, sections, buttons, and visual fidelity from the design.

- Figma: https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1
- Homepage frame: node 1:12437; header: 1:12438. Desktop canvas is 1440px wide and roughly 11578px tall. Figma additionally has Culture, Project, City and Developer pages; the formal assignment explicitly requests the homepage.
- Local directory: /Users/priyanshu/Documents/ChatGPT/off-c/investoxpert-homepage
- GitHub: https://github.com/priyanshwho/investoxpert-homepage-assignment
- User asked to work locally, use short meaningful commits, and push using local Git rather than the GitHub web editor.
- User requested the Ponytail coding skill: https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md. Local skill: /Users/priyanshu/.agents/skills/top-15-claude-code/ponytail/ponytail/SKILL.md. Prefer simple readable components, minimal dependencies, meaningful checks and no unnecessary abstraction.

## Architecture and setup

```
src/app/             App Router, root layout, page composition, shared CSS
src/components/      Client-side property search
src/components/sections/  Homepage sections
src/data/            content shared by sections
public/images/       optimized original photos exported from the Figma
package.json          Next.js 16, React 19, TypeScript and Tailwind 4
postcss.config.mjs    Tailwind PostCSS plugin
README.md             setup and rendering explanation
```

Use Node.js 20.9+ and run npm install, npm run dev, npm run build, npm start. The local machine previously had network restrictions, so node_modules was temporarily symlinked to an existing Next.js installation. The dependency folder is ignored. Install dependencies normally when network access is available. The production script uses webpack because Turbopack rejected that symlink. The route has force-dynamic and produces request-time server rendering; interactive search, project filters and testimonial controls use client components.

## Implemented work

- Original Figma family hero photo (mirrored as per the design), headline, CTA, and three search mode controls.
- Trusted developers strip (brand labels are text approximations).
- Four featured property cards with Figma photos and design sample prices, filters and CTA.
- Five market cards with original city images.
- Market insights and awards with original imagery.
- Consultation banner, trust cards, eight office cards and statistics.
- Testimonial layout and original images; public videos are available but their precise mapping to the Figma people has not been verified.
- Past events, six-step buying timeline, team culture principles, dream-home banner, conversation CTA, FAQ and footer.
- CSS media queries and Tailwind responsive grids.
- Multiple incremental local commits.

## Design fidelity checklist for the next agent

Do not treat the current version as a pixel-perfect completed assignment. Compare the rendered page to the actual Figma at the desktop width and inspect each section after scrolling. The original images have been exported using the Figma image layer download link. In the browser, use Cmd-click on a photo to select the underlying layer; if it selects a mask or overlay, select the named image layer in Layers, then click the properties panel's Download image link. Save and optimize in public/images. Do not use a screenshot of the complete page as its implementation.

Important outstanding items:
- Fine-tune spacing, typography, logo artwork, color, exact photo crops and card details. The Figma hero is 1440 × 1024; currently it is close but the picture composition and font are not exact. Compare the header logo, property panel and developer strip against the reference.
- Replace text-only developer logos with exported Figma logos when accessible. Figma order: Palm Olympia, M3M, LODHA, DLF, SOBHA, OMAXE, EMAAR, then & 50+ More.
- Match the trust section layout and exact copy, FAQ questions/answers and footer; several current strings are paraphrased. Confirm the consultation image crop and all event/testimonial thumbnails.
- Add or refine the section carousel buttons, property city selector, details and contact interactions to match the Figma. Current property search demonstrates UI state only, no backend or AI integration. Filters are demo data; verify status rather than inferring actual availability. Some CTAs go to contact anchors or the company's public website.
- Check Figma testimonial author-to-video mapping before claiming the videos match the depicted individuals. Current copies use generic customer labels; exact names visible in Figma are Rahul & Nisha Malhotra, Vikram Mehta, Rahul Sharma and Rajeev Mehta.
- File has no separate mobile/tablet Figma frames observed; adapt the desktop design with reasonable responsive behavior. Repeat checks at 320, 390, 768, 1024, 1440 widths, and visually inspect full sections on each breakpoint. Verify links, FAQ, tabs and filters using keyboard and mouse.
- The user has not asked to send the final repository to the recruiter. They will continue in T3 Code.

## Prior verification

The previous production build passed TypeScript and Next.js compilation with the route labeled dynamic/server-rendered on demand. A browser check on the pre-final asset revision confirmed no horizontal overflow at 320, 390, 768, 1024, and 1440 px. The original office grid used external photos and revealed one missing Dubai image. This handoff revision replaces all office photos with local Figma exports and adds the remaining event and testimonial photos and consultation banner. Recheck the final revision in a browser, including image loading and all interactions.

Inspect `git log --oneline` and `git status` for the exact handoff commit. Keep the README accurate and document any limitations before submission.

Final handoff verification: after correcting the local image references, npm run build passed TypeScript and compilation and confirmed dynamic SSR for /. The final revision has not undergone a full browser visual or interaction review. That is the first remaining task in T3 Code.
