<script setup lang="ts">
import type { EmblaProps } from "~/types";
import EmblaButtons from "./EmblaButtons.vue";
import EmblaDots from "./EmblaDots.vue";

const props = defineProps<EmblaProps>();

const { emblaRef, goToPrev, prevButtonDisabled, goToNext, nextButtonDisabled, goTo, scrollSnaps, selectedSnap, emblaWatch } = useEmbla(props)

const slots = useSlots();

emblaWatch()

provide('embla', reactive({
    goToPrev,
    prevButtonDisabled: computed(() => prevButtonDisabled.value),
    goToNext,
    nextButtonDisabled: computed(() => nextButtonDisabled.value),
    goTo,
    scrollSnaps: computed(() => scrollSnaps.value),
    selectedSnap: computed(() => selectedSnap.value),
    slots,
    slides: props.slides
}));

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
        <button v-if="(slides && slides.length > 1) || 'slides' in slots" class="embla-btn"
          :disabled="prevButtonDisabled"
          @click="goToPrev">
          <slot name="arrow-left" :disabled="prevButtonDisabled">
            <Icon name="akar-icons:chevron-left-small" />
          </slot>
        </button>
        <button v-if="(slides && slides.length > 1) || 'slides' in slots" class="embla-btn"
          :disabled="nextButtonDisabled"
          @click="goToNext">
          <slot name="arrow-right" :disabled="nextButtonDisabled">
            <Icon name="akar-icons:chevron-right-small" />
          </slot>
        </button>
      </div>
      <!-- <EmblaButtons /> -->
      <!-- <div class="embla__dots">

        <button :class="[
          'embla__dot',
          index === selectedSnap ? 'embla__dot--selected' : ''
        ]" :key="index" v-for="(_, index) in scrollSnaps" @click="goTo(index)">
        </button>

      </div> -->
      <EmblaDots />
    </div>
  </div>
</template>
