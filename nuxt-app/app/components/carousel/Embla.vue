<script setup lang="ts">
import useEmblaCarousel from "embla-carousel-vue";
import Fade from "embla-carousel-fade";
import type { EmblaCarouselType, EmblaEventType, EmblaOptionsType } from "embla-carousel";

const emblaPlugins = ['Fade'] as const;

type EmblaPluginsOptions = (typeof emblaPlugins)[number];
type EmblaPlugins = Array<EmblaPluginsOptions>

type EmblaOptionsTypeExtended = EmblaOptionsType & {
  plugins?: EmblaPlugins;
}; 

const props = defineProps<{
  slides?: unknown[];
  options?: EmblaOptionsTypeExtended;
  buttonPosition?: 'inline-start-block-end' | 'inline-between-block-center'
}>();

const pluginMap: Record<EmblaPluginsOptions, any> = {
  Fade: Fade(),
};

const pluginValidation = computed(() => {
  const plugins = props.options?.plugins;
  if (!plugins) return [];
  const validPlugins: any[] = [];
  for (const plugin of plugins) {
    if (emblaPlugins.includes(plugin)) {
      validPlugins.push(pluginMap[plugin]);
    }
  }
  return validPlugins;
});

const [emblaRef, emblaApi] = useEmblaCarousel(props.options ?? {}, pluginValidation.value);

const prevButtonDisabled = ref(true)
const nextButtonDisabled = ref(true)
const scrollSnaps = ref<number[]>([])
const selectedSnap = ref(0)

const goTo = (index: number) => emblaApi.value?.scrollTo(index)
const goToPrev = () => emblaApi.value?.scrollPrev();
const goToNext = () => emblaApi.value?.scrollNext();
const setupSnaps = (emblaApi: EmblaCarouselType) => (scrollSnaps.value = emblaApi.scrollSnapList())
const setActiveSnap = (emblaApi: EmblaCarouselType) =>
  (selectedSnap.value = emblaApi.selectedScrollSnap())

const toggleButtonsDisabled = (emblaApi: EmblaCarouselType) => {
  prevButtonDisabled.value = !emblaApi.canScrollPrev()
  nextButtonDisabled.value = !emblaApi.canScrollNext()
}

watch(
  emblaApi,
  (api) => {
    if (!api) return

    toggleButtonsDisabled(api)
    api.on('reInit', toggleButtonsDisabled)
    api.on('select' as EmblaEventType, toggleButtonsDisabled)
    setupSnaps(api)
    setActiveSnap(api)

    api.on('reInit', setupSnaps)
    api.on('reInit', setActiveSnap)
    api.on('select', setActiveSnap)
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
