# Bilingual Academic Homepage & Technical Notes Preview

A clean, bilingual (English / 简体中文) academic homepage and technical notes site template built with [VitePress](https://vitepress.dev/).

*(Currently populated with anonymized preview placeholders. Replace `docs/.vitepress/data/profile.ts`, `docs/index.md`, `docs/zh/index.md`, and `docs/public/avatar-placeholder.svg` with your own information when ready.)*

## Features
- **Bilingual Academic Homepage**: `/` (English) and `/zh/` (简体中文)
- **Technical Notes & Knowledge Base**: `/notes/` and `/zh/notes/` with auto-generated sidebars
- **Research-Friendly Writing**: LaTeX math (`markdown-it-mathjax3`), client-side Mermaid diagrams, offline bilingual full-text search, and interactive BibTeX copy drawers
- **Automated Deployment**: GitHub Actions pipeline deploying to GitHub Pages on push to `main`

## Local Development

```powershell
# Install dependencies
npm install

# Start live-reload dev server
npm run docs:dev

# Production build check
npm run docs:build

# Preview built site locally
npm run docs:preview
```

## Directory Layout

```text
.
├── .github/workflows/deploy.yml      # GitHub Actions Pages deployment
├── docs/
│   ├── index.md                      # English academic homepage (/)
│   ├── zh/index.md                   # Chinese academic homepage (/zh/)
│   ├── public/                       # Static assets (avatar-placeholder.svg, favicon.svg, .nojekyll)
│   ├── .vitepress/
│   │   ├── config.mts                # Site config, locales, search, math, Mermaid hook
│   │   ├── sidebar.mts               # Automatic sidebar generator for /notes/ & /zh/notes/
│   │   ├── data/profile.ts           # Single source of truth for profile, news & publications
│   │   └── theme/                    # AcademicHome.vue, MermaidBlock.vue, custom.css
│   ├── notes/                        # English technical notes (/notes/)
│   └── zh/notes/                     # Chinese technical notes (/zh/notes/)
└── package.json
```

## Quick Customization

- **Update bio, affiliation, links, news, publications, or education**: Edit `docs/.vitepress/data/profile.ts` (single file updates both EN and ZH).
- **Replace template publications**: Change or replace entries in `publications` inside `profile.ts` and remove `isTemplateExample: true`.
- **Add a new note**: Create a `.md` file under `docs/notes/<category>/` or `docs/zh/notes/<category>/` with `title:` in YAML frontmatter — the sidebar updates automatically.
- **Add a CV**: Place `CV.pdf` in `docs/public/` and uncomment `cv: '/CV.pdf'` in `docs/.vitepress/data/profile.ts` (plus wire a button in `AcademicHome.vue`).
