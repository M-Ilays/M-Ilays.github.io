# Muhammad Ilyas — QA Automation Engineer & SDET

Personal portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Requirements

- Node.js 22 or later
- npm

## Local development

```powershell
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Checks and production build

```powershell
npm run lint
npm run build
```

The build runs TypeScript project checks and writes the production site to `docs/`. The repository's GitHub Pages configuration serves the `main` branch's `/docs` folder.

## Deploying to GitHub Pages

Build the site, review the generated files in `docs/`, then commit and push them when you are ready to publish. No deployment is performed by these local commands.

For the inquiry form, configure `VITE_WEB3FORMS_ACCESS_KEY` in a local `.env` file for local builds or as a GitHub Actions secret for the workflow. The form provider's access key is used by the browser and will be present in the public JavaScript bundle; do not put private credentials or unrelated secrets in this variable. Keep `.env` out of version control.

## Contact form

The form validates required fields in the browser and submits through Web3Forms when configured. If the service is not configured or unavailable, visitors can use the direct email link instead.
