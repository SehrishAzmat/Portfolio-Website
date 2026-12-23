# Sehrish Azmat — Portfolio (v2)

Personal portfolio, live at https://sehrishazmat.github.io/Portfolio-Website/

Built with React + TypeScript + Vite. The first version (2025, plain HTML/CSS) is kept at
[`/v1/`](https://sehrishazmat.github.io/Portfolio-Website/v1/index.html) and tagged `v1.0`.

## Edit the content

All text (profile, experience, projects, skills) lives in [`src/data.ts`](src/data.ts).
Replace `public/Sehrish-Azmat-CV.pdf` to update the CV download.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
GitHub Pages. In the repository settings, Pages → Source must be set to **GitHub Actions**.
