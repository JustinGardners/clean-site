import useEmblaCarousel from "embla-carousel-vue";
import type { EmblaCarouselType, EmblaEventType } from "embla-carousel";
import type { EmblaPluginsOptions, EmblaProps } from "~/types";
import { emblaPlugins } from "~/types/tokens";
import Fade from "embla-carousel-fade";

export default function useEmbla(props: EmblaProps) {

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
  emblaWatch
}

}