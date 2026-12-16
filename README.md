# Architecture Website Starter

An independent Studio Luck homepage concept built with the Next.js App Router, JavaScript, Tailwind CSS, GSAP with ScrollTrigger, and Lucide React. Search indexing is disabled for this speculative design.

## Run locally

Use Node.js 20.9 or newer. This project was tested on Node.js 24.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the versions in the lockfile on a fresh checkout |
| `npm run dev` | Serve the homepage on port 3000 by default |
| `npm run lint` | Check the source with ESLint and Next.js Core Web Vitals rules |
| `npm run build` | Compile and prerender the production site |
| `npm start` | Serve a completed production build |

When developing through a trusted preview host, set `DEV_PREVIEW_HOST` in `.env.local` to that hostname without its protocol, port or path. Local development works without it.

## Adapt to another studio

1. Copy `src/config/prospects/studio-luck.js` to a new prospect file. Replace the content and change the export in `src/config/index.js`. Keep navigation targets aligned with the section IDs in the components.
2. The headline array contains the first line, the start of the second line and its italic ending. Check wrapping after editing. The gallery expects a list of concept studies, with descriptive alt text. Its visible caption identifies AI imagery.
3. Review the palette, spacing and responsive rules in `src/app/globals.css`, the local fonts and metadata in `src/app/layout.js`, and the favicon in `src/app/icon.svg`.
4. The page order lives in `src/app/page.js`. The section components in `src/components/Editorial.js` render the studio overview, numbered practice list, work placeholder and about text. The gallery and mobile navigation manage their own interactions. `PageMotion.js` applies GSAP effects only when the visitor allows motion.

## Content and rights

See `research/studio-luck-research.md` for sources and open questions. The three images in `public/studies` are fictional AI studies generated for this concept. The projects array is deliberately empty. Adding entries alone will not publish them. Replace the placeholder in the Work component with a gallery of approved material once attribution, publication rights and credits are confirmed. Review all concept labels and metadata before a public launch.

DM Sans and Newsreader are hosted locally with their SIL Open Font License files in `src/app/fonts`.
