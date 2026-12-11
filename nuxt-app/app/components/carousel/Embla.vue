<script setup lang="ts">
import useEmblaCarousel from "embla-carousel-vue";

const props = defineProps<{
  slides?: unknown[];
}>();

const [emblaRef, emblaApi] = useEmblaCarousel({
  loop: true,
});

const goToPrev = () => emblaApi.value?.scrollPrev();
const goToNext = () => emblaApi.value?.scrollNext();

const slots = useSlots();

</script>

<template>
  <div class="embla">
    <div ref="emblaRef" class="embla__viewport">
      <div class="embla__container">
        <template v-if="slots.slides">
          <slot name="slides" />
        </template>
        <template v-else-if="slides && slides.length > 0">
          <div v-for="(slide, index) in slides" :key="index" class="embla__slide">
            <slot name="slide" :slide="slide" />
          </div>
        </template>
      </div>
    </div>

    <button v-if="(slides && slides.length > 1) || (slots.slides && slots.slides().length > 1)" class="embla-btn js-prev" @click="goToPrev">◀</button>

    <button v-if="(slides && slides.length > 1) || (slots.slides && slots.slides().length > 1)" class="embla-btn js-next" @click="goToNext">▶</button>
  </div>
</template>
