<script setup lang="ts">
import type { ProductCard } from "~/types/embla";

const props = defineProps<{
  product: ProductCard;
}>();
</script>

<template>
  <article class="product">
    <img :src="`https:${product.prodImages}`" :alt="product.title" />

    <h4>
      {{ product.title }}
    </h4>

    <div class="price">
      <span class="rrpPrice">
        {{ product.price }}
      </span>
    </div>

    <span class="availability"></span>
  </article>
</template>
