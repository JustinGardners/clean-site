<script setup lang="ts">
import Hero from "~/components/Hero.vue";
import type { HeroProps } from "~/types";

const props = defineProps<{
  banner: HeroProps;
}>();


</script>

<template>
  <Hero v-bind="banner" />
  <!-- <a :href="banner.href">
    <picture>
      <source media="(max-width: 575px)" :srcset="banner.mobileImage" />

      <img :src="banner.image" :alt="banner.heading" />
    </picture>

    <div class="container">
      <div class="row">
        <div
          class="col"
          :data-style="banner.headingStyle"
          :data-position="banner.textPosition"
          :style="bannerStyles"
        >
          <div
            class="col-12"
            :class="!banner.text && !banner.cta ? 'col-md-6' : 'col-md-5'"
          >
            <h2 v-if="banner.heading">
              <span>{{ banner.heading }}</span>
            </h2>

            <p v-if="banner.text">
              <span>{{ banner.text }}</span>
            </p>

            <span v-if="banner.cta" class="embla-cta">
              {{ banner.cta }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </a> -->
</template>
