<template>
    <div class="flex justify-center items-center h-screen">
        <div class="max-w-sm w-full text-center">
            <p class="text-7xl font-bold text-red-600">
                {{ error.statusCode }}
            </p>
            <p class="mt-4 text-5xl font-semibold">Oops!</p>
            <p class="mt-4 text-lg text-gray-600">{{ error.message }}</p>
            <button
                class="my-7 bg-green-600 py-1 px-2 text-white rounded hover:bg-green-700"
                @click="handleClearError"
            >
                Go Home...
            </button>
        </div>
    </div>
</template>

<script setup>
    defineProps(["error"]);

    const handleClearError = () => {
        clearError({ redirect: "/" });
    };
</script>
