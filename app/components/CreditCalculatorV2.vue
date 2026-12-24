<script setup>
import { ref } from 'vue';

const hourlyRateInput = ref('85.00');
const discountInput = ref('0');
const hours = ref(4);
const minutes = ref(42);
const totalAmountInput = ref('400.00');

const parseNumber = (value) => {
    if (!value) {
        return 0;
    }
    const normalized = String(value).replace(',', '.');
    const parsed = parseFloat(normalized);
    return Number.isNaN(parsed) ? 0 : parsed;
};

const sanitizeCurrencyInput = (rawValue) => {
    // Allow only digits, dots, and commas
    let cleaned = rawValue.replace(/[^0-9.,]/g, '');

    // Keep only the first decimal separator (. or ,)
    const parts = cleaned.split(/[.,]/);
    if (parts.length > 2) {
        const separatorMatch = cleaned.match(/[.,]/);
        const firstSeparator = separatorMatch ? separatorMatch[0] : '.';
        cleaned = `${parts[0]}${firstSeparator}${parts.slice(1).join('')}`;
    }

    // Limit decimal places to 2 digits
    const updatedParts = cleaned.split(/[.,]/);
    if (updatedParts.length === 2 && updatedParts[1].length > 2) {
        const separatorMatch = cleaned.match(/[.,]/);
        const separator = separatorMatch ? separatorMatch[0] : '.';
        cleaned = `${updatedParts[0]}${separator}${updatedParts[1].slice(0, 2)}`;
    }

    return cleaned;
};

const sanitizeDiscountInput = (rawValue) => {
    // Allow only digits and dots
    let cleaned = rawValue.replace(/[^0-9.]/g, '');

    // Keep only the first dot
    const parts = cleaned.split('.');
    if (parts.length > 2) {
        cleaned = `${parts[0]}.${parts.slice(1).join('')}`;
    }

    // Clamp value between 0 and 100
    const numericValue = parseFloat(cleaned);
    if (!Number.isNaN(numericValue) && numericValue > 100) {
        cleaned = '100';
    }

    return cleaned;
};

const getDiscountMultiplier = () => {
    const discount = Math.min(100, Math.max(0, parseNumber(discountInput.value)));
    return 1 - discount / 100;
};

const handleRateInput = (event) => {
    const cleaned = sanitizeCurrencyInput(event.target.value);
    hourlyRateInput.value = cleaned;
    event.target.value = cleaned;

    updateFromTime();
};

const handleDiscountInput = (event) => {
    const cleaned = sanitizeDiscountInput(event.target.value);
    discountInput.value = cleaned;
    event.target.value = cleaned;

    updateFromTime();
};

const handleAmountInput = (event) => {
    const cleaned = sanitizeCurrencyInput(event.target.value);
    totalAmountInput.value = cleaned;
    event.target.value = cleaned;

    updateFromAmount();
};

const updateFromTime = () => {
    const rate = parseNumber(hourlyRateInput.value);
    const multiplier = getDiscountMultiplier();
    const effectiveRate = rate * multiplier;

    const h = parseInt(hours.value, 10) || 0;
    const m = parseInt(minutes.value, 10) || 0;

    const decimalHours = h + m / 60;
    const calculatedTotal = decimalHours * effectiveRate;

    totalAmountInput.value = calculatedTotal > 0 ? calculatedTotal.toFixed(2) : '0.00';
};

const updateFromAmount = () => {
    const rate = parseNumber(hourlyRateInput.value);
    const multiplier = getDiscountMultiplier();
    const effectiveRate = rate * multiplier;
    const amount = parseNumber(totalAmountInput.value);

    if (effectiveRate <= 0) {
        hours.value = 0;
        minutes.value = 0;
        return;
    }

    const decimalHours = amount / effectiveRate;
    const wholeHours = Math.floor(decimalHours);
    const remainingMinutes = Math.round((decimalHours - wholeHours) * 60);

    if (remainingMinutes === 60) {
        hours.value = wholeHours + 1;
        minutes.value = 0;
    } else {
        hours.value = wholeHours;
        minutes.value = remainingMinutes;
    }
};
</script>

<template>
    <div
        class="max-w-md mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md space-y-4 border border-gray-200 dark:border-gray-800 transition-colors"
    >
        <h2 class="text-lg font-bold text-gray-800 dark:text-gray-100">Bidirectional Credit Calculator</h2>

        <!-- Input 1: Hourly Rate -->
        <div>
            <label for="hourly-rate" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Hourly Rate ($)
            </label>
            <input
                id="hourly-rate"
                :value="hourlyRateInput"
                @input="handleRateInput"
                type="text"
                inputmode="decimal"
                placeholder="85.00"
                class="w-full px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
        </div>

        <!-- Input 2: Discount (%) -->
        <div>
            <label for="discount-percent" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Discount (%)
            </label>
            <div class="relative">
                <input
                    id="discount-percent"
                    :value="discountInput"
                    @input="handleDiscountInput"
                    type="text"
                    inputmode="decimal"
                    placeholder="0"
                    class="w-full px-3 py-2 pr-8 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                />
                <span class="absolute right-3 top-2.5 text-gray-400 dark:text-gray-500 text-sm pointer-events-none">
                    %
                </span>
            </div>
        </div>

        <!-- Input 3: Hours and Minutes -->
        <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Duration (Hours & Minutes)
            </label>
            <div class="flex gap-2">
                <div class="flex-1">
                    <div class="relative">
                        <input
                            v-model.number="hours"
                            @input="updateFromTime"
                            type="number"
                            min="0"
                            aria-label="Hours"
                            class="w-full px-3 py-2 pr-8 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                        />
                        <span
                            class="absolute right-3 top-2.5 text-gray-400 dark:text-gray-500 text-sm pointer-events-none"
                        >
                            h
                        </span>
                    </div>
                </div>
                <div class="flex-1">
                    <div class="relative">
                        <input
                            v-model.number="minutes"
                            @input="updateFromTime"
                            type="number"
                            min="0"
                            max="59"
                            aria-label="Minutes"
                            class="w-full px-3 py-2 pr-10 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                        />
                        <span
                            class="absolute right-3 top-2.5 text-gray-400 dark:text-gray-500 text-sm pointer-events-none"
                        >
                            min
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Input 4: Total Amount -->
        <div>
            <label for="total-amount" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Total Amount ($)
            </label>
            <input
                id="total-amount"
                :value="totalAmountInput"
                @input="handleAmountInput"
                type="text"
                inputmode="decimal"
                placeholder="400.00"
                class="w-full px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
        </div>
    </div>
</template>
