<script setup lang="ts">

const { rating = 1 } = defineProps<{ rating: number }>();

</script>

<template>
    <div class="product__rating">
        <ul class="tw:grid tw:grid-cols-5 tw:max-w-fit">
            <li v-for="n in 5" :key="n"
                :class="{ 'product__rating__rated': n <= rating }"></li>
        </ul>
    </div>
</template>