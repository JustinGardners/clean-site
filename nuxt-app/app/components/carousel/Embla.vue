<script setup lang="ts">
import type { EmblaProps } from "~/types";
import EmblaButtons from "./EmblaButtons.vue";
import EmblaDots from "./EmblaDots.vue";

const props = withDefaults(defineProps<EmblaProps>(), {
    options: () => ({
      markers: 'both',
      buttons: 'both',
    }),
});

const { getEmblaSlideWidth } = useColumns();

const slots = useSlots();

const pointerType = computed(() => getPrimaryPointerType())

const { finalConfig } = useComponentConfig<{}, NonNullable<EmblaProps['options']> & { mergeConfig?: boolean }>({
  componentName: 'embla',
  propConfig: () => ({ markers: 'both', buttons: 'both', ...props.options }),
})

const { emblaRef, goToPrev, prevButtonDisabled, goToNext, nextButtonDisabled, goTo, scrollSnaps, selectedSnap, emblaWatch } = useEmbla(props, finalConfig)

const showMarkers = computed(() => finalConfig.value?.markers !== false ? (finalConfig.value?.markers === 'both' || finalConfig.value?.markers === pointerType.value) : false)
const showButtons = computed(() => finalConfig.value?.buttons !== false ? (finalConfig.value?.buttons === 'both' || finalConfig.value?.buttons === pointerType.value) : false)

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

const noOfColumns = computed(() => {
    if(props.options?.columns) {
        const noOfCols = (() => {
            switch (props.options?.columns) {
                case 1:
                    return getEmblaSlideWidth(1)
                    break;
                case 2:
                    return getEmblaSlideWidth(2)
                    break;
                case 3:
                    return getEmblaSlideWidth(3)
                    break;
                case 4:
                    return getEmblaSlideWidth(4)
                    break;
                case 5:
                    return getEmblaSlideWidth(5)
                    break;
                case 6:
                    return getEmblaSlideWidth(6)
                    break;
                case 7:
                    return getEmblaSlideWidth(7)
                    break;
                case 8:
                    return getEmblaSlideWidth(8)
                    break;
                case 9:
                    return getEmblaSlideWidth(9)
                    break;
                case 10:
                    return getEmblaSlideWidth(10)
                    break;
                case 11:
                    return getEmblaSlideWidth(11)
                    break;
                case 12:
                    return getEmblaSlideWidth(12)
                    break;
            
                default:
                    break;
            }
        })()
        return noOfCols
    }
    return null
})

</script>

<template>

  <div class="embla" :class="[props.buttonPosition ? 'embla--btn-' + props.buttonPosition : '', noOfColumns]">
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
    <div class="embla__controls" v-if="showButtons || showMarkers">
      <EmblaButtons v-if="showButtons" />
      <EmblaDots v-if="showMarkers" />
    </div>
  </div>
</template>
