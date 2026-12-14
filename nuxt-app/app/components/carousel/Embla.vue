<script setup lang="ts">
import useEmblaCarousel from "embla-carousel-vue";
import type { EmblaCarouselType, EmblaEventType, EmblaOptionsType } from "embla-carousel";

const props = defineProps<{
  slides?: unknown[];
  options?: EmblaOptionsType;
  buttonPosition?: 'inline-start-block-end' | 'inline-between-block-center'
}>();

const [emblaRef, emblaApi] = useEmblaCarousel(props.options ?? {});

const prevButtonDisabled = ref(true)
const nextButtonDisabled = ref(true)

const goToPrev = () => emblaApi.value?.scrollPrev();
const goToNext = () => emblaApi.value?.scrollNext();

const toggleButtonsDisabled = (emblaApi: EmblaCarouselType) => {
  prevButtonDisabled.value = !emblaApi.canScrollPrev()
  nextButtonDisabled.value = !emblaApi.canScrollNext()
}

watch(
  emblaApi,
  (api) => {
    if (!api) return

    toggleButtonsDisabled(api)
    api.on('reinit' as EmblaEventType, toggleButtonsDisabled)
    api.on('select' as EmblaEventType, toggleButtonsDisabled)
  },
  { immediate: true }
)

const slots = useSlots();

</script>

<template>
  
  <div class="embla" :class="props.buttonPosition ? 'embla--btn-' + props.buttonPosition : ''">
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
    <div class="embla__controls">
      <div class="embla__buttons">
        <button v-if="(slides && slides.length > 1) || (slots.slides && slots.slides().length > 1)" class="embla-btn" @click="goToPrev"><slot name="arrow-left" :disabled="prevButtonDisabled"><Icon name="akar-icons:chevron-left-small" /></slot></button>
        <button v-if="(slides && slides.length > 1) || (slots.slides && slots.slides().length > 1)" class="embla-btn" @click="goToNext"><slot name="arrow-right" :disabled="nextButtonDisabled"><Icon name="akar-icons:chevron-right-small" /></slot></button>
      </div>
      <div class="embla__dots"></div>
    </div>
  </div>
</template>
