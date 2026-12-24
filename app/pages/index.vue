<script setup lang="ts">
useHead({
    title: 'Pages Index',
});

const router = useRouter();
const {
    public: { appVersion },
} = useRuntimeConfig();

function formatTitle(path: string): string {
    const segment =
        path
            .replace(/^\/+|\/+$/g, '')
            .split('/')
            .pop() || path;

    return segment.replace(/[-_]+/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

const pages = computed(() => {
    return router
        .getRoutes()
        .filter((route) => {
            if (route.path === '/') return false;
            if (route.path.includes(':') || route.path.includes('*')) return false;
            return true;
        })
        .map((route) => ({
            path: route.path,
            title:
                typeof route.meta.title === 'string' && route.meta.title.trim().length > 0
                    ? route.meta.title
                    : formatTitle(route.path),
            description: typeof route.meta.description === 'string' ? route.meta.description : '',
        }))
        .sort((a, b) => a.path.localeCompare(b.path));
});
</script>

<template>
    <main
        class="min-h-screen bg-neutral-50 text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100"
    >
        <div class="mx-auto max-w-4xl px-6 py-16">
            <header class="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p
                        class="mb-2 inline-flex items-center gap-1.5 rounded-full bg-neutral-200/70 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                    >
                        <Icon name="lucide:layers" class="h-3.5 w-3.5" />
                        Nuxt 4 Playground
                    </p>
                    <h1 class="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                        Independent Pages
                    </h1>
                    <p class="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                        Drop any standalone Vue file inside
                        <code
                            class="rounded bg-neutral-200/80 px-1.5 py-0.5 font-mono text-xs text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                        >
                            app/pages/
                        </code>
                        and it appears here automatically.
                    </p>
                </div>

                <div class="flex flex-col items-start gap-2 sm:items-end">
                    <a
                        href="https://github.com/tiagofrancafernandes/nuxt-vue-independent-static-pages"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-neutral-300 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-neutral-50"
                    >
                        <Icon name="lucide:github" class="h-3.5 w-3.5" />
                        GitHub
                        <Icon name="lucide:arrow-up-right" class="h-3 w-3 text-neutral-400 dark:text-neutral-500" />
                    </a>
                    <span class="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        {{ pages.length }} {{ pages.length === 1 ? 'page' : 'pages' }}
                    </span>
                </div>
            </header>

            <section v-if="pages.length > 0" class="grid gap-3 sm:grid-cols-2">
                <NuxtLink
                    v-for="page in pages"
                    :key="page.path"
                    :to="page.path"
                    class="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
                >
                    <div class="flex items-start justify-between gap-3">
                        <div>
                            <h2
                                class="text-base font-medium text-neutral-900 group-hover:text-neutral-950 dark:text-neutral-100 dark:group-hover:text-white"
                            >
                                {{ page.title }}
                            </h2>
                            <p class="mt-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                                {{ page.path }}
                            </p>
                        </div>
                        <Icon
                            name="lucide:arrow-up-right"
                            class="h-4 w-4 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-700 dark:text-neutral-500 dark:group-hover:text-neutral-200"
                        />
                    </div>
                    <p v-if="page.description" class="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
                        {{ page.description }}
                    </p>
                </NuxtLink>
            </section>

            <section
                v-else
                class="rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center dark:border-neutral-700 dark:bg-neutral-900"
            >
                <Icon name="lucide:file-plus-2" class="mx-auto mb-3 h-7 w-7 text-neutral-400 dark:text-neutral-500" />
                <p class="text-sm font-medium text-neutral-800 dark:text-neutral-200">No pages found yet</p>
                <p class="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Create a file like
                    <code
                        class="rounded bg-neutral-100 px-1.5 py-0.5 font-mono dark:bg-neutral-800 dark:text-neutral-200"
                    >
                        app/pages/my-test.vue
                    </code>
                    to get started.
                </p>
            </section>

            <footer class="mt-12 flex items-center justify-end text-xs text-neutral-500 dark:text-neutral-400">
                <a
                    v-if="appVersion && appVersion !== 'dev'"
                    :href="`https://github.com/tiagofrancafernandes/nuxt-vue-independent-static-pages/commit/${appVersion}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 font-mono transition hover:text-neutral-900 dark:hover:text-neutral-100"
                >
                    <Icon name="lucide:git-commit-horizontal" class="h-3.5 w-3.5" />
                    version {{ appVersion }}
                </a>
                <span v-else class="inline-flex items-center gap-1.5 font-mono">
                    <Icon name="lucide:git-commit-horizontal" class="h-3.5 w-3.5" />
                    version {{ appVersion || 'dev' }}
                </span>
            </footer>
        </div>
    </main>
</template>
