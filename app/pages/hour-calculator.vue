<template>
    <div
        class="w-full h-screen bg-white dark:bg-gray-900/80 text-gray-800 dark:text-white rounded-xl shadow-md space-y-4 border border-gray-200 dark:border-gray-800 transition-colors"
    >
        <div class="p-3 text-2xl">
            <NuxtLink to="/">Home</NuxtLink>
        </div>
        <div class="flex flex-col gap-3">
            <div class="w-full text-center">
                <h4>CreditCalculatorV1.vue</h4>
                <CreditCalculatorV1 />
            </div>
            <div class="w-full text-center">
                <h4>CreditCalculatorV2.vue</h4>
                <CreditCalculatorV2 />
            </div>
        </div>
    </div>
</template>
