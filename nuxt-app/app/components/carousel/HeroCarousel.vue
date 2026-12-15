<script setup lang="ts">
import type { HeroProps } from "~/types";
import Embla from "./Embla.vue";
import HeroBanner from "./HeroBanner.vue";

type Hero = HeroProps;

defineProps<{
  banners: Hero[];
}>();

</script>

<template>
  <section class="hero-carousel">
    <Embla :slides="banners" :options="{
      loop: true,
      plugins: ['Fade']
    }">
      <template #slide="{ slide }">
        <HeroBanner :banner="slide as Hero" />
      </template>
    </Embla>
  </section>
</template>
