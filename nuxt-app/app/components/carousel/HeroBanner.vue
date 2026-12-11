<script setup lang="ts">
import { computed } from "vue";
import type { Banner } from "~/types/embla";

const props = defineProps<{
  banner: Banner;
}>();

const bannerStyles = computed(() =>
  Object.fromEntries(
    Object.entries({
      "--clr-hero-background": props.banner.slideBackground,
      "--clr-hero-font": props.banner.slideFontColour,
      "--clr-hero-alpha": props.banner.slideAlpha,
      "--clr-action-background": props.banner.slideActionBackground,
      "--clr-action-font": props.banner.slideActionFontColour,
    }).filter(([, value]) => value),
  ),
);
</script>

<template>
  <a :href="banner.href">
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
  </a>
</template>
