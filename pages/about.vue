<template>
    <div>
        <h2>About</h2>
        <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut
            temporibus expedita fugiat saepe molestiae labore, molestias
            similique iste laborum. Minima.
        </p>
        <h1>{{ data }}</h1>
    </div>
</template>

<script setup>
    const { data } = await useFetch("/api/saeed?name=saeed", {
        method: "post",
        body: {
            name: "object",
            age: 30,
        },
    });
</script>
