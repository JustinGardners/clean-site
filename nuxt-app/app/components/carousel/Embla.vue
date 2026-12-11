<script setup lang="ts">
import useEmblaCarousel from "embla-carousel-vue";

const props = defineProps<{
  slides: unknown[];
}>();

const [emblaRef, emblaApi] = useEmblaCarousel({
  loop: true,
});

const goToPrev = () => emblaApi.value?.scrollPrev();
const goToNext = () => emblaApi.value?.scrollNext();
</script>

<template>
  <div class="embla">
    <div ref="emblaRef" class="embla__viewport">
      <div class="embla__container">
        <div v-for="(slide, index) in slides" :key="index" class="embla__slide">
          <slot name="slide" :slide="slide" />
        </div>
      </div>
    </div>

    <button class="embla-btn js-prev" @click="goToPrev">◀</button>

    <button class="embla-btn js-next" @click="goToNext">▶</button>
  </div>
</template>
