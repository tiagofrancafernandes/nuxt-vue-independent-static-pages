# AGENTS.md

Guidelines for coding agents working in this repository.

## Project Purpose

A minimal **Nuxt 4** playground designed for creating and testing independent Vue.js pages inside `app/pages/`.

## Architecture & Conventions

- **Directory structure**: Follow Nuxt 4 conventions (`app/` as the source directory).
- **Pages**: Place standalone Vue pages in `app/pages/`. Each file automatically becomes a route and is listed on `app/pages/index.vue` via `useRouter().getRoutes()`.
- **Page metadata**: Optional `definePageMeta({ title: '...', description: '...' })` can be used in any page so `app/pages/index.vue` displays a custom title and description.
- **No shared layout wrapper**: `app/app.vue` renders `<NuxtPage />` directly so every test page controls 100% of its viewport. Do not add a global navbar, header, sidebar, or footer to `app/app.vue` or introduce a default layout unless explicitly requested.
- **Package manager**: Use `npm`.

## Styling

- **Tailwind CSS v4** is configured via the `@tailwindcss/vite` Vite plugin in `nuxt.config.ts`.
- Global CSS entry is `app/assets/css/main.css` with `@import "tailwindcss";`.
- Do not add `tailwind.config.js` or PostCSS-based Tailwind v3 setup. Use Tailwind v4 CSS-first configuration (`@theme`, etc.) when customization is needed.

## Icons

- Use `@nuxt/icon` via `<Icon name="<collection>:<icon>" />`.
- Do not add ad-hoc inline SVGs or alternative icon libraries unless explicitly requested.

## Verification Commands

- Install dependencies: `npm install`
- Development server: `npm run dev`
- Production build: `npm run build`
- Static generation check: `npm run generate`
- Local preview: `npm run preview`

## Vercel Deployment

- Keep the project compatible with zero-config Vercel deployment (default Nuxt 4 / Nitro auto-detection).
- Do not add `vercel.json` overrides or custom Nitro presets unless explicitly requested.

## Scope & Minimalism

- Keep dependencies and configuration strictly minimal.
- Do not add ESLint, Prettier, state management libraries, or UI component libraries unless explicitly asked.
