<template>
    <div>
        <div class="mb-4 flex justify-between items-center">
            <h2 class="pt-4 text-green-600">Product</h2>
            <NuxtLink to="/" class="text-green-600">Home</NuxtLink>
        </div>
        <div class="grid grid-cols-4 gap-5">
            <div v-for="product in products">
                <ProductCard :product="product" />
            </div>
        </div>
    </div>
</template>

<script setup>
    definePageMeta({
        layout: "products",
    });

    const { data: products } = await useFetch(
        "https://fakestoreapi.com/products"
    );
</script>
