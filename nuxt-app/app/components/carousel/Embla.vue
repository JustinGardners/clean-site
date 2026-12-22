<script setup lang="ts">
import type { EmblaProps } from "~/types";

const props = defineProps<EmblaProps>();

const { emblaRef, goToPrev, prevButtonDisabled, goToNext, nextButtonDisabled, goTo, scrollSnaps, selectedSnap, emblaWatch } = useEmbla(props)

const slots = useSlots();

emblaWatch()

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
          @click="goToPrev">
          <slot name="arrow-left" :disabled="prevButtonDisabled">
            <Icon name="akar-icons:chevron-left-small" />
          </slot>
        </button>
        <button v-if="(slides && slides.length > 1) || 'slides' in slots" class="embla-btn"
          @click="goToNext">
          <slot name="arrow-right" :disabled="nextButtonDisabled">
            <Icon name="akar-icons:chevron-right-small" />
          </slot>
        </button>
      </div>
      <div class="embla__dots">

        <button :class="[
          'embla__dot',
          index === selectedSnap ? 'embla__dot--selected' : ''
        ]" :key="index" v-for="(_, index) in scrollSnaps" @click="goTo(index)">
          <!-- Button content -->
        </button>

      </div>
    </div>
  </div>
</template>
