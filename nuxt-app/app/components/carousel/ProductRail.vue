<script setup lang="ts">
import type { ProductCard } from "~/types/embla";

defineProps<{
  title: string;
  products: ProductCard[];
  viewMoreUrl?: string;
}>();
</script>

<template>
  <section class="product-rail">
    <div class="container">
      <BlocksSectionTitle :title="title" :view-more-url="viewMoreUrl" />

      <CarouselEmbla
        class="js-product-rail product-rail__carousel"
        :slides="products"
      >
        <template #slide="{ slide }">
          <CarouselProductCard :product="slide as ProductCard" />
        </template>
      </CarouselEmbla>
    </div>
  </section>
</template>
