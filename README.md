# NEXORA AI

**Your Intelligent Career Companion** — a responsive career and internship platform portfolio demo built with React, Vite, and JavaScript.

## What’s inside

- A polished landing page and demo login / registration.
- Dashboard with career momentum chart, saved roles, application counts, and activity.
- Searchable, filterable internship examples with bookmarks and detail pages.
- Application tracker with create, edit, delete, status filtering, and drag-and-drop between stages.
- PDF resume text extraction and transparent, rule-based sample keyword reflection (not AI analysis).
- Local topic-matched career assistant prompts (not a connected AI model).
- Self-reported skill progress and profile / appearance settings.
- Browser `localStorage` persistence.

All listings and content are illustrative. Authentication is a front-end demo only. No API keys, real AI service, or backend are configured. Resume PDFs are read locally by PDF.js and are not uploaded.

## Requirements

- Node.js 20+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). You can explore the dashboard without signing in; login and signup demonstrate local-only form flows.

## Production build

```bash
npm run build
npm run preview
```

The static production bundle is generated in `dist/`.

## GitHub upload

Create an empty repository on GitHub, then run these commands from the project folder (replace the URL with your own):

```bash
git init
git add .
git commit -m "Build NEXORA AI career companion"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nexora-ai.git
git push -u origin main
```

Do not add secrets or private resume files to the repository.

## Deploy to Vercel

1. Push the project to GitHub and import that repository in Vercel, or run `npx vercel` from the project directory.
2. Select **Vite** as the framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. No environment variables are required for this demo.

Vercel detects Vite automatically. If adding routes outside the current app later, configure a rewrite to `index.html` for SPA navigation.

## Structure

```text
src/
  components/   Shared UI and application shell
  context/      Local application state and persistence
  data/         Clearly identified sample opportunity data
  pages/        Landing, auth, dashboard, opportunities, tracker, resume, assistant, skills, settings
  utils/        Browser storage helpers
  App.jsx       Route configuration and transitions
  main.jsx      React entry point
  styles.css    Design system and responsive styles
```

## Future integration

The UI state and sample data are isolated from page components where practical. Replace demo auth, listings, and assistant reply logic with secure backend services when ready. Keep AI credentials on a server; never expose API keys in the browser.
