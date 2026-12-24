# Nuxt 4 Independent Pages

A minimal **Nuxt 4** playground for creating and testing standalone Vue.js pages styled with **Tailwind CSS v4** (via the Vite plugin) and **Iconify** icons via `@nuxt/icon`. Ready for zero-config deployment on **Vercel**.

**Repository:** [github.com/tiagofrancafernandes/nuxt-vue-independent-static-pages](https://github.com/tiagofrancafernandes/nuxt-vue-independent-static-pages)

## Stack

- **Nuxt 4** (using the `app/` directory convention)
- **Vue 3** (`<script setup>`)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **`@nuxt/icon`** for Iconify icons
- **Vercel** (zero-config Nitro auto-detection)

## Project Structure

```text
.
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── main.css         # Tailwind CSS v4 entry (@import "tailwindcss";)
│   ├── pages/
│   │   ├── index.vue            # Auto-generated directory of all pages
│   │   └── example-page.vue     # Minimal standalone example page
│   └── app.vue                  # Renders <NuxtPage /> directly (no shared layout)
├── public/
│   └── robots.txt
├── AGENTS.md
├── GEMINI.md
├── nuxt.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build locally |
| `npm run generate` | Pre-render the site as static files |

## Adding a New Independent Page

Create any `.vue` file inside `app/pages/`. Because `app/app.vue` renders `<NuxtPage />` directly with no shared navbar or footer, each page owns 100% of its viewport and layout.

The home page (`/`) automatically lists every static route in `app/pages/`.

```vue
<!-- app/pages/my-test.vue -->
<script setup lang="ts">
definePageMeta({
  title: 'My Test Page',
  description: 'Optional description shown on the index page.',
})

useHead({
  title: 'My Test Page',
})
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-neutral-50 p-6">
    <div class="rounded-xl border border-neutral-200 bg-white p-6">
      <Icon name="lucide:rocket" class="h-6 w-6 text-neutral-800" />
      <h1 class="mt-2 text-xl font-semibold">Hello from my test page</h1>
    </div>
  </main>
</template>
```

## Tailwind CSS v4

Tailwind CSS v4 is registered directly in `nuxt.config.ts` using `@tailwindcss/vite` and imported via `app/assets/css/main.css`:

```css
@import "tailwindcss";
```

No `tailwind.config.js` is required. Custom theme tokens can be declared directly in `app/assets/css/main.css` with `@theme`.

## Icons (`@nuxt/icon`)

Use the `<Icon />` component with any Iconify collection name (for example `lucide:*`, `mdi:*`, `tabler:*`, `fa7-solid:*`):

```vue
<Icon name="lucide:sparkles" class="h-5 w-5" />
```

## Deploying to Vercel

This project uses standard Nuxt 4 defaults, which Vercel detects automatically with zero extra configuration.

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the Vercel dashboard and deploy.

Or deploy directly with the Vercel CLI:

```bash
npx vercel
```
