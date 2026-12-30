import useEmblaCarousel from "embla-carousel-vue";
import type { EmblaCarouselType, EmblaEventType, EmblaOptionsType, EmblaPluginType } from "embla-carousel";
import type { MaybeRefOrGetter } from "vue";
import type { EmblaPluginsOptions, EmblaProps } from "~/types";
import { emblaPlugins } from "~/types/tokens";
import { getDefaultEmblaOptions, resolveEmblaOptions } from "~/utils/emblaOptions";
import Fade from "embla-carousel-fade";

export default function useEmbla(props: EmblaProps, config?: MaybeRefOrGetter<EmblaProps['options']>) {

const pluginMap: Record<EmblaPluginsOptions, EmblaPluginType> = {
  Fade: Fade(),
};

const resolvedOptions = computed(() => resolveEmblaOptions(config ? toValue(config) : props.options))

const carouselOptions = computed<EmblaOptionsType>(() => {
  const { columns, plugins, markers, buttons, ...options } = resolvedOptions.value;
  return options;
});

const pluginValidation = computed(() => {
  const plugins = resolvedOptions.value.plugins;
  if (!plugins) return [];
  const validPlugins: EmblaPluginType[] = [];
  for (const plugin of plugins) {
    if (emblaPlugins.includes(plugin)) {
      validPlugins.push(pluginMap[plugin]);
    }
  }
  return validPlugins;
});    

const [emblaRef, emblaApi] = useEmblaCarousel(carouselOptions, pluginValidation);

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

const emblaWatch = () => {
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
}

return {
  emblaRef,
  emblaApi,
  prevButtonDisabled,
  nextButtonDisabled,
  scrollSnaps,
  selectedSnap,
  goTo,
  goToPrev,
  goToNext,
  emblaWatch,
  getDefaultEmblaOptions,
}

}