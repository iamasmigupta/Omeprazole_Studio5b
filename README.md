# The Quiet Switch — Omeprazole, decoded

An interactive scientific explainer of omeprazole's molecular structure and mechanism of action.
Studio 5B design assignment by **Asmi Gupta** (`AsmiGupta_Omeprazole_Studio5b`).

Static React site: no backend, no sign-in, no tracking, and no environment variables.

## Requirements
- Node.js 18 or newer (tested with Node 20 and 24)
- Yarn 1 (`npm install -g yarn`)

## Run locally
```bash
yarn install        # installs the exact versions in yarn.lock
yarn start          # dev server at http://localhost:3000
```

## Production build
```bash
yarn build          # static site written to build/
npx serve build     # optional: preview the production build locally
```
`"homepage": "."` in package.json makes all asset paths relative, so the build works from any folder or sub-path.

## Deploy with GitHub Pages
1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes the site on every push to `main`.
   The site appears at `https://<username>.github.io/<repository>/`.

## Deploy with Vercel
Import the repository on vercel.com. It is detected as Create React App; keep the defaults
(build command `yarn build`, output directory `build`). No environment variables are needed.

## Environment variables
None. The only value read at build time is `PUBLIC_URL`, which Create React App sets automatically.

## Project structure
- `src/App.js`: page composition and smooth scrolling (Lenis, turned off for reduced motion)
- `src/components/site/`: one component per section (Hero, Molecule structure, Mechanism simulation, Practicals, Sucralfate and Pantoprazole comparisons, Omez case study, Quiz, Context and footer, Process note)
- `src/data/content.js`: all scientific copy, comparison tables, quiz questions and sources
- `src/App.css`, `src/styles/sections.css`: visual system (navy #192856, coral #FF784F, off-white #F4F2ED)
- `public/brand/`: Dr. Reddy's logo and Omez® pack photo
- `public/AsmiGupta_Omeprazole_Studio5b_ProcessNote.pdf`: one-page process note, linked from the site
- `process-note/process-note.html`: source of the PDF (see below)

## Simulation keyboard shortcuts
When the simulation is on screen, or when focus is inside it: **Space** play/pause, **← / →** previous/next stage, **R** replay.
Shortcuts are ignored while typing in a field, while the process note dialog is open, and when the simulation is off screen.

## Regenerating the process note PDF
Open `process-note/process-note.html` in Chrome and print it to PDF (A4, margins none, background graphics on),
or run:
```bash
google-chrome --headless --no-pdf-header-footer --print-to-pdf=public/AsmiGupta_Omeprazole_Studio5b_ProcessNote.pdf process-note/process-note.html
```
The HTML file loads its fonts from Google Fonts, so it needs an internet connection when you render it.

## Fonts, assets and licences
- Playfair Display, DM Sans and DM Mono are self-hosted through Fontsource packages (SIL Open Font License 1.1).
- Icons: lucide-react (ISC licence).
- `drreddys-logo.png`: Dr. Reddy's Laboratories logo, from drreddys.com. `omez-20-pack.jpg`: Omez® 20 mg pack photo, from Apollo Pharmacy's product listing.
  These are trademarks of Dr. Reddy's Laboratories Ltd., used here only for non-commercial educational purposes, with credit on the site.
- The Omez price shown (₹61.00 per strip of 20, Apollo Pharmacy, checked 22 December 2026) is a dated snapshot. Re-check it before republishing.

## Disclaimer
Educational content only, not medical advice.
