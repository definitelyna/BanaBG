# Bana Boardgame

Static, bilingual (Vietnamese/English) catalogue of our board games. Next.js, TypeScript, Tailwind; hosted on Vercel.

- `npm run dev` starts the site at http://localhost:3000
- `npm run build` checks every game file and builds all pages
- **Games:** one file per game in `content/games/`. The file name becomes the page address. Fields are defined in `src/lib/games.ts`.
- **Covers:** 800x800 JPG on white in `public/games/`. Leave out `image` to show the "Coming soon" card.
- **Site wording and translations:** `src/lib/i18n.ts`
