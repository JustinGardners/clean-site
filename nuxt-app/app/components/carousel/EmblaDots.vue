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
      <div class="embla__dots">

        <button :class="[
          'embla__dot',
          index === embla.selectedSnap ? 'embla__dot--selected' : ''
        ]" :key="index" v-for="(_, index) in embla.scrollSnaps" @click="embla.goTo(index)">
          <!-- Button content -->
        </button>

      </div>
</template>