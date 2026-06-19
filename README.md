# Radejemaro — Portfolio

Personal portfolio website for Ramon Macias (Radejemaro), full-stack developer.

## Stack

React 19, TypeScript 6, Vite 8, Tailwind CSS 4, Motion (Framer Motion).

## Features

- Internationalisation (ES/EN) via LangProvider and JSON dictionaries.
- Dark/light theme with OKLCH colour system, persisted to localStorage.
- Volleyball court hero visual — SVG with fire/electric/water colour metaphor.
- ProcessFlow modal for step-by-step process visualisation.
- Zigzag experience roadmap with SVG Bézier connector lines.
- Multi-step contact form backed by Web3Forms.
- NavDots section navigation driven by IntersectionObserver.
- Full CSP security headers.

## Architecture

LangProvider wraps the entire component tree. Seven sections rendered inside `<main>`. All copy and content driven by JSON data files. SVG icons are inline — no icon library dependency.

## Getting started

```
npm install
npm run dev
npm run build
```

Set `VITE_WEB3FORMS_KEY` in `.env` (get one at web3forms.com).

## Deployment

Vite produces a static build. Deploy to Vercel or any static host. `public/_headers` includes HSTS + CSP headers.

## Pending

- Place CV PDFs at `public/cv/cv-es.pdf` and `public/cv/cv-en.pdf`.
