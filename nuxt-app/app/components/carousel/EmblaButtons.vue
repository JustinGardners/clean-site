<script setup lang="ts">
const embla = inject('embla') as {
    goToPrev: () => void;
    prevButtonDisabled: boolean;
    goToNext: () => void;
    nextButtonDisabled: boolean;
    goTo: (index: number) => void;
    scrollSnaps: Array<any>;
    selectedSnap: number;
    slots: Record<string, any>;
    slides: Array<any>;
};

</script>

<template>
      <div class="embla__buttons">
        <button v-if="(embla.slides && embla.slides.length > 1) || 'slides' in embla.slots" class="embla-btn"
          :disabled="embla.prevButtonDisabled"
          @click="embla.goToPrev">
          <slot name="arrow-left" :disabled="embla.prevButtonDisabled">
            <Icon name="akar-icons:chevron-left-small" />
          </slot>
        </button>
        <button v-if="(embla.slides && embla.slides.length > 1) || 'slides' in embla.slots" class="embla-btn"
          :disabled="embla.nextButtonDisabled"
          @click="embla.goToNext">
          <slot name="arrow-right" :disabled="embla.nextButtonDisabled">
            <Icon name="akar-icons:chevron-right-small" />
          </slot>
        </button>
      </div>    
</template>