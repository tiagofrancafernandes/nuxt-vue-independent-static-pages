<script setup lang="ts">
definePageMeta({
    title: 'Example Page',
    description: 'Minimal standalone page using Tailwind CSS v4 and @nuxt/icon.',
});

useHead({
    title: 'Example Page',
});

const count = ref(0);
</script>

<template>
    <main
        class="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-16 text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100"
    >
        <div
            class="w-full max-w-md rounded-2xl border border-neutral-200 p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
        >
            <div
                class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
            >
                <Icon name="lucide:sparkles" class="h-5 w-5" />
            </div>

            <h1 class="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                Example Independent Page
            </h1>
            <p class="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                This page owns the entire viewport with no shared layout wrapper. Edit or delete
                <code
                    class="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                >
                    app/pages/example-page.vue
                </code>
                or create new files in
                <code
                    class="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                >
                    app/pages/
                </code>
                .
            </p>

            <div
                class="mt-6 flex items-center justify-between rounded-xl bg-neutral-50 px-4 py-3 dark:bg-neutral-800/60"
            >
                <span class="text-sm text-neutral-600 dark:text-neutral-400">Counter</span>
                <div class="flex items-center gap-3">
                    <button
                        type="button"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        aria-label="Decrement counter"
                        @click="count--"
                    >
                        <Icon name="lucide:minus" class="h-4 w-4" />
                    </button>
                    <span class="w-6 text-center font-mono text-sm font-medium">{{ count }}</span>
                    <button
                        type="button"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white transition hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
                        aria-label="Increment counter"
                        @click="count++"
                    >
                        <Icon name="lucide:plus" class="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div class="mt-6">
                <NuxtLink
                    to="/"
                    class="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                >
                    <Icon name="lucide:arrow-left" class="h-4 w-4" />
                    Back to pages index
                </NuxtLink>
            </div>
        </div>
    </main>
</template>
