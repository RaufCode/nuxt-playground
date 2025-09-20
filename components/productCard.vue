<template>
    <div class="text-center p-4 border rounded-md shadow-md">
        <div class="w-40 h-40 mx-auto flex items-center justify-center">
            <img
                :src="product.image"
                alt="product_image"
                class="object-contain w-full h-full"
            />
        </div>
        <p class="truncate mt-2">{{ product.title }}</p>
        <NuxtLink
            :to="`/products/${product.id}`"
            class="text-white bg-green-600 px-4 py-1 rounded-full inline-block mt-2"
        >
            View Details
        </NuxtLink>
    </div>
</template>

<script setup>
    const { product } = defineProps(["product"]);
</script>

<style scoped></style>
