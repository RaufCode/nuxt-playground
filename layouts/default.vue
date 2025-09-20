<template>
    <div class="shadow-md p-4 mb-4">
        <header
            class="max-w-6xl flex justify-between w-full items-center mx-auto"
        >
            <NuxtLink to="/" class="text-2xl font-bold block"
                >My Nuxt App</NuxtLink
            >
            <nav class="flex justify-between gap-4 text-green-600">
                <NuxtLink to="/" class="block">Home</NuxtLink>
                <NuxtLink to="/about" class="block">About</NuxtLink>
                <NuxtLink to="/products" class="block">Products</NuxtLink>
            </nav>
        </header>
    </div>
    <div>
        <div class="max-w-6xl mx-auto">
            <slot />
        </div>
    </div>
</template>

<script setup></script>
