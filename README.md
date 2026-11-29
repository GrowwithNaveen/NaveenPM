# Naveen’s Portfolio

A static portfolio built with HTML, CSS, and browser JavaScript. It has no build step or package manager and can be served directly by Vercel.

## Project structure

- `index.html`, `projects.html`, `project.html`, `tenets.html`, `audiophile.html`, and `bookshelf.html` are the page shells.
- `about.html` redirects older About links to the Product process section on the homepage.
- `app.js` renders the shared header, footer, and contact panel and handles navigation and theme preferences.
- `site/` contains template helpers and the Work and personal page renderers. `data.js` contains the structured content they use.
- `case-studies/` contains the detail-page renderers, professional case study styles, original case study content, and the Zomato slide viewer.
- `styles.css` and `portfolio.css` contain the design system, page layouts, and Light and Noir themes.
- `assets/` contains the portrait, case study visuals, slides, and site icons. Theme-specific project images use `-light` and `-dark` filenames.
- `vercel.json` configures clean URLs for deployment.
- `archive v1/` is a complete local backup of the pre-refactor site, including design drafts and unused assets. Git ignores this folder.

## Edit and preview

1. Update homepage copy in `index.html`, structured content in `data.js`, and case study copy in `case-studies/`.
2. Update shared navigation and theme behavior in `app.js` and page layouts in their respective renderers.
3. Update visual styles in `styles.css` and `portfolio.css`.
4. Put images in `assets/` and reference them with relative paths.
5. Preview locally by opening `index.html`, or from this folder run `python3 -m http.server 8000` and visit `http://localhost:8000` for a closer match to deployment.

For a new case study, add the card to `data.js` and register its detail renderer in `case-studies/project-page.js`.

The site uses system font fallbacks when Google Fonts is unavailable. The Zomato slide viewer loads PDF.js on demand and falls back to the Google Drive preview if the renderer is unavailable.

## Recommended update workflow

Use the local folder for normal edits, and treat GitHub as the shared source of truth:

1. Make and review changes locally.
2. Commit the finished change to a feature branch, then merge it into `main` when ready.
3. Connect the GitHub repository to Vercel. Vercel will create preview deployments for branches and update the production deployment when `main` changes.
4. Keep direct edits in GitHub for small, urgent changes only, then pull those changes back into the local folder before continuing.

This keeps the local copy, GitHub history, and deployed site aligned. Vercel can assign a stable `*.vercel.app` production address; a custom domain can be attached later in the Vercel project settings.

## Vercel deployment settings

- Framework preset: **Other** (static site)
- Root directory: repository root
- Build command: none
- Output directory: repository root/default static output
- Install command: none

`vercel.json` enables clean URLs and disables trailing slashes. The site uses relative links and project IDs in the query string, so case-study links work without a build step.
