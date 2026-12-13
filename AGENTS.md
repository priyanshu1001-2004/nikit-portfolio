# AGENTS.md

## Project

This is a frontend-only portfolio for Nikit Mathur, built with React, Vite, JavaScript, Tailwind CSS, plain CSS, and OGL for the hero carousel. The current visitor journey includes the intro, hero, about, expertise, experience, selected work with hash-based project detail pages, education, and contact/footer. Content is static and centralized in `src/data/`. There is no backend, CMS, API, or routing library; preserve the existing hash-based project navigation unless a task explicitly calls for a change.

## Required Before Changes

- Inspect relevant existing files, `package.json`, `vite.config.js`, and `eslint.config.js`.
- Read `design.md` before UI or styling work.
- Keep changes small and avoid unrelated edits.
- Preserve existing application behavior unless the task explicitly changes it.
- Do not install dependencies unless they are necessary and approved.

## Stack

- React 19 and React DOM
- Vite 8
- JavaScript ES6+ with JSX
- Tailwind CSS
- Plain CSS for global reset and theme tokens
- ESLint

Do not introduce TypeScript, UI libraries, animation libraries, state libraries, or testing frameworks without explicit approval.

## Structure

Use the existing source directories:

- `src/assets/` - images and other imported assets.
- `src/components/` - focused reusable React components.
- `src/sections/` - portfolio page sections.
- `src/data/` - centralized static content and configuration.
- `src/styles/` - global reset and theme tokens plus named component/section stylesheets.
- `src/App.jsx` - application composition.
- `src/main.jsx` - React entry point.

Create components, sections, data modules, or folders only when they are needed. Do not add empty placeholder files.

## React and Content

- Use functional components and readable JSX.
- Use Tailwind utilities for component styling.
- Use `src/styles/global.css` only for reset, base elements, design tokens, and genuinely shared styles.
- Keep portfolio copy, links, labels, and repeated values in `src/data/`.
- Separate reusable UI from page-specific composition.
- Avoid unnecessary abstractions and inline styles.
- Use semantic HTML, explicit button types, descriptive labels, and meaningful image alternatives.

## Styling

- Keep CSS variables centralized in `src/styles/global.css`.
- Keep all CSS files inside `src/styles/`. Limit `global.css` to design tokens, reset/base styles, generic accessible states, and genuinely shared utilities. Put component- or section-specific selectors in a clearly named file in `src/styles/` and import it from its JSX module. Components styled entirely with Tailwind utilities do not need an empty CSS file.
- Use `data-theme="dark"` and `data-theme="light"` for theme switching.
- Preserve visible keyboard focus and adequate contrast.
- Make responsive layouts with Tailwind breakpoints.
- Do not implement animations unless explicitly requested.
- Do not finalize colors, typography, or layouts that have not been approved.

## Validation

For source changes, run `npm run lint` and `npm run build`. For UI changes, also inspect the development or preview page at mobile and desktop widths.

After completion, report changed files, validation results, unresolved decisions, and any intentionally unchanged files.
