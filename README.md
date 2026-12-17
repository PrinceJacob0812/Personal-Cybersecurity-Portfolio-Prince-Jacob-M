# Prince Jacob — Security Realms Portfolio

A React + TypeScript + Vite portfolio for Prince Jacob M, featuring:
- Three.js / React Three Fiber animated hero core and starfield
- Framer Motion interactions, dossier modals and responsive card motion
- GSAP ScrollTrigger reveal animations
- Emerald THREXIA Phoenix defensive identity
- Violet SHINZO Dragon offensive identity
- Responsive touch gestures: horizontal swipe navigates sections; vertical swipe remains native scroll
- Live public GitHub repository list via GitHub REST API
- Resume-based experience, skills, project and research sections

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to the existing GitHub Pages repository

This repository is configured with Vite `base: './'`, so it can be deployed as a GitHub Pages project site.

1. Extract this ZIP.
2. In your GitHub repository, replace the old root `index.html` with the project files and folders from this ZIP:
   - `index.html`
   - `package.json`
   - `package-lock.json` (if generated locally)
   - `vite.config.ts`
   - `tsconfig*.json`
   - `src/`
   - `public/`
3. Add a GitHub Actions workflow at `.github/workflows/pages.yml` (template below), or configure Pages to deploy the `dist` folder using Actions.
4. Commit and push.
5. In GitHub → Settings → Pages, set Source to GitHub Actions.

### GitHub Pages workflow

Create `.github/workflows/pages.yml`:

```yaml
name: Deploy React portfolio to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Notes

- Your personal portrait and Phoenix/Dragon artwork are local assets in `public/assets/`.
- GitHub repositories are fetched from the public GitHub API; if the API is rate-limited, the profile link remains available.
- THREXIA and SHINZO are labelled as concepts / in development to avoid overstating unfinished capabilities.
- Review contact details, links and project descriptions before publishing.
