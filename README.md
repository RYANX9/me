# Ahmed Messaad portfolio (Next.js)

Rebuilt from the design file `Ahmed_Messaad_portfolio.html`. The desktop screens are drawn at 1440px and the phone home screen at 390px. Colours, type, spacing and copy come from that file.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev                  # development, http://localhost:3000
npm run build && npm start   # production build
```

## Pages

- `/` home. Shows the desktop design at 900px and wider, and the phone design below that.
- `/projects` the twelve projects. The filter chips link to `/projects?cat=...`.
- `/projects/[slug]` one case-study layout for each of the twelve projects.
- `/publications`. The About section is at the bottom of the homepage.

## Where things live

- `lib/projects.ts` all project data: stages, status lines, case-study copy, facts and links. Long titles are scaled down automatically so they stay on one line (`fitSize`).
- `app/page.tsx` contains the homepage and its About section; `app/publications/page.tsx` contains the publication details.
- `app/screens.css` each design screen's rules, scoped to that screen so the screens cannot collide.
- `app/globals.css` fonts, the desktop/phone switch and the narrow-screen rules. The rules use `!important`, so the desktop values stay exactly as designed.
- `public/images/ahmed.jpg` the portrait. `public/fonts/` the Hanken Grotesk and Libre Caslon files from the design. `public/files/iser-certificate.pdf` opened by "View the certificate".

## Header and footer

One header and one footer are rendered for every page from `app/layout.tsx`: `components/SiteHeader.tsx` uses plain text links, and `components/SiteFooter.tsx` contains contact and external profile links. Their styles are in `app/site-chrome.css`.

## Project tile images

`public/images/projects/<slug>.jpg`, one per project, generated abstract illustrations in the site palette. Replace a file with the same name to change a tile.

## Notes

- Only HemaVision has a case-study screen in the design. The other eleven use the same layout, with copy drafted from the project facts. Review them in `lib/projects.ts`.
- "Copy citation" copies the citation to the clipboard.
- Below 900px, the non-home pages stack their columns. The design has no phone version for them, so these are reflowed, not designed.

