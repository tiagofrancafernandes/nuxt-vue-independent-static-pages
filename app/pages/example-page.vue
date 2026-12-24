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
    <main class="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-16 text-neutral-900">
        <div class="w-full max-w-md rounded-2xl border border-neutral-200 p-8 shadow-sm">
            <div
                class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800"
            >
                <Icon name="lucide:sparkles" class="h-5 w-5" />
            </div>

            <h1 class="text-2xl font-semibold tracking-tight">Example Independent Page</h1>
            <p class="mt-2 text-sm leading-relaxed text-neutral-600">
                This page owns the entire viewport with no shared layout wrapper. Edit or delete
                <code class="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-800">
                    app/pages/example-page.vue
                </code>
                or create new files in
                <code class="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-800">app/pages/</code>
                .
            </p>

            <div class="mt-6 flex items-center justify-between rounded-xl bg-neutral-50 px-4 py-3">
                <span class="text-sm text-neutral-600">Counter</span>
                <div class="flex items-center gap-3">
                    <button
                        type="button"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition hover:bg-neutral-100"
                        aria-label="Decrement counter"
                        @click="count--"
                    >
                        <Icon name="lucide:minus" class="h-4 w-4" />
                    </button>
                    <span class="w-6 text-center font-mono text-sm font-medium">{{ count }}</span>
                    <button
                        type="button"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white transition hover:bg-neutral-800"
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
                    class="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition hover:text-neutral-900"
                >
                    <Icon name="lucide:arrow-left" class="h-4 w-4" />
                    Back to pages index
                </NuxtLink>
            </div>
        </div>
    </main>
</template>
