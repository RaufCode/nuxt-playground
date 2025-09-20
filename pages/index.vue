<template>
    <div>
        <h2 class="text-green-600">Home</h2>
        <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut
            temporibus expedita fugiat saepe molestiae labore, molestias
            similique iste laborum. Minima.
        </p>
    </div>
</template>

<script setup>
    useHead({
        title: "Home Page",
        meta: [
            {
                name: "description",
                content: "This is the home page of our Nuxt 3 application.",
            },
        ],
    });
</script>
