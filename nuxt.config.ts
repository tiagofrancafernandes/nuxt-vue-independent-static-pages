import { execSync } from 'node:child_process';
import tailwindcss from '@tailwindcss/vite';

function getShortCommitHash(): string {
    const vercelSha = process.env.VERCEL_GIT_COMMIT_SHA;
    if (vercelSha) {
        return vercelSha.slice(0, 7);
    }

    try {
        return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
            .toString()
            .trim();
    } catch {
        return 'dev';
    }
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['@nuxt/icon'],
    css: ['~/assets/css/main.css'],
    app: {
        head: {
            link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
        },
    },
    runtimeConfig: {
        public: {
            appVersion: getShortCommitHash(),
        },
    },
    vite: {
        plugins: [tailwindcss()],
    },
});
