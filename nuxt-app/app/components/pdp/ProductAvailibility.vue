<script setup lang="ts">

type ProductAvailibilityProps = {
    data: Array<any>;
};

const { data } = defineProps<ProductAvailibilityProps>();
</script>

<template>
<p class="product__status">{{ data.find((product) => product.product.raw.availability.includes("instock")) ? "In Stock - usually despatched within 24 hours" : "Not in Stock" }}</p>
</template>