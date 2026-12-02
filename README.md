# Fisherman Engineering website

Public website for Fisherman Engineering SRL, an independent Romanian engineering and technology innovation company.

The site presents engineering capabilities, research interests, collaboration opportunities, company information and the company’s open-source Human-Robot Interface project. It uses Astro and Tailwind CSS and builds to static files in `dist/`.

## Local development

Use npm and Node.js 22.12 or newer.

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Content and brand

- `src/pages/` contains the public pages and static sitemap and robots endpoints.
- `src/lib/capabilities.ts` and `src/lib/projects.ts` provide content shared by the homepage and the relevant detail pages.
- `src/lib/site.ts` contains navigation and public contact links.
- `src/components/ProjectCard.astro` renders project summaries and details, with optional media and roadmap content.
- `src/styles/global.css` and `design/` provide FE Signal Halo design tokens, assets and guidelines.
- `/projects/brain` is the BRAIN case study. It is a direct page and is not listed on the homepage or the projects index. Illustration source is in `src/components/brain/`, `src/lib/brain-scene.js` and `src/scripts/brain-figure.js`.

Copyright Fisherman Engineering SRL.
