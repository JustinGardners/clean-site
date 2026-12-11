<script setup lang="ts">
import type { Banner } from "~/types/embla.js";
import Embla from "./Embla.vue";
import HeroBanner from "./HeroBanner.vue";

defineProps<{
  banners: Banner[];
}>();
</script>

<template>
  <section class="hero-carousel">
    <Embla class="js-hero-carousel" :slides="banners">
      <template #slide="{ slide }">
        <HeroBanner :banner="slide as Banner" />
      </template>
    </Embla>
  </section>
</template>
