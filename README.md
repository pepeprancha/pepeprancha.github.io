# Portfolio

Personal site built with [Astro](https://docs.astro.build). Static, fast, free to host.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

## Where things live

| What | Where |
|---|---|
| Name, headline, contacts, languages | `src/data/site.ts` |
| Projects (one file each, with their own colors, font and logo) | `src/content/projects/en/<slug>.md` |
| About text and "Now" list | `src/content/about/en.md` |
| Logos and images | `src/assets/brands/<project>/`, `src/assets/research/` |
| Interface words (menu, labels) | `src/i18n/ui.ts` |
| Colors and type | `src/styles/global.css` |

## Add a project

1. Copy one of the files in `src/content/projects/en/` and rename it. The file name becomes the address: `my-thing.md` → `/work/my-thing/`.
2. Fill in the fields at the top (`title`, `tagline`, `year`, `role`, `status`, `field`, `stack`, `links`, `order`).
3. Write the page below the fields in Markdown.
4. Optional: give it its own identity with `brand` (see `labcrew.md`):
   - `bg`, `fg`, `muted`, `accent`: the project's colors
   - `font`: `archivo`, `outfit` or `jakarta` (add more in `src/layouts/Base.astro` and `src/components/ProjectCard.astro`)
   - `wordmark` and `logo`: the name and symbol shown on the card
   - `art`: decoration on the home card: `bubbles`, `screenshot` (with `screenshot:`), `stars` or `none`
5. `draft: true` hides a project without deleting it.
6. The first project (lowest `order`) gets the big card on the home page.

## Motion

Animations live in `src/scripts/motion.ts` (GSAP for reveals and magnetic buttons, Lenis for smooth scrolling). Add `data-reveal` to any element to fade it in on scroll, `data-magnetic` to make it lean toward the cursor. Everything turns off for visitors who ask their system for reduced motion.

## Add Portuguese

1. Write the Portuguese files in `src/content/projects/pt/` (same file names as in `en/`) and `src/content/about/pt.md`.
2. In `src/data/site.ts`, change `languages` to `['en', 'pt']`.

The Portuguese site then appears under `/pt/`, and the menu gets a language switch.

## Before publishing

- Search for `TODO` and write every section in your own words.
- Replace the `https://example.com` links.
- Fill in `email`, `github` and `linkedin` in `src/data/site.ts`.

## Publish

Any static host works. The simplest: push this folder to a GitHub repository and import it on Vercel, Netlify or Cloudflare Pages (build command `npm run build`, output folder `dist`).
