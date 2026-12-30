<script setup lang="ts">
import type { CarouselProps } from '~/types';
import Embla from './Embla.vue';
import useColumns from '~/composables/useColumns';
const carouselRef = ref<HTMLDivElement | null>(null);

const slots = useSlots();
const { getColumnMin } = useColumns();

const props = withDefaults(defineProps<CarouselProps>(), {
    id: '',
    slides: () => [],
    markers: false,
    buttons: false,
    emblaFallback: true,
    unwrapped: false,
});

///// TODO - Add opinioned computed column widths based on props.columns - seee LayoutGrid.vue for reference
const noOfColumns = computed(() => {
    if(props.columns) {
        const noOfCols = (() => {
            switch (props.columns) {
                case 1:
                    return getColumnMin(1)
                    break;
                case 2:
                    return getColumnMin(2)
                    break;
                case 3:
                    return getColumnMin(3)
                    break;
                case 4:
                    return getColumnMin(4)
                    break;
                case 5:
                    return getColumnMin(5)
                    break;
                case 6:
                    return getColumnMin(6)
                    break;
                case 7:
                    return getColumnMin(7)
                    break;
                case 8:
                    return getColumnMin(8)
                    break;
                case 9:
                    return getColumnMin(9)
                    break;
                case 10:
                    return getColumnMin(10)
                    break;
                case 11:
                    return getColumnMin(11)
                    break;
                case 12:
                    return getColumnMin(12)
                    break;
            
                default:
                    break;
            }
        })()
        return `${noOfCols}`
    }
    return null
})


const useEmblaAsFallback = ref(false);

const optionClasses = computed(() => {
    return {
        carousel: ['carousel', props.classes?.carousel, props.markers ? 'carousel--scroll-markers' : '', props.buttons ? 'carousel--scroll-buttons' : '', props.buttonPosition ? `carousel--scroll-buttons-${props.buttonPosition}` : ''],
        slide: ['carousel__slide', props.classes?.slide]
    }
});

const carouselStyle = computed(() => props.id ? { '--carousel-anchor-name': `--${props.id}` } : undefined);

const useEmblaFallback = () => carouselRef.value && props.emblaFallback && !cssCarouselIsSupported();

onMounted(() => {
    if (useEmblaFallback()) {
        useEmblaAsFallback.value = true;
    }
});                                                                                                                                                         

</script>

<template>

    <div 
        v-if="!props.unwrapped && !useEmblaAsFallback"
        ref="carouselRef" 
        :class="[optionClasses.carousel, noOfColumns]"
        :style="carouselStyle"
    >
        <template v-if="slots.slides">
            <slot name="slides"></slot>
        </template>
        <template v-else-if="props.slides && props.slides.length">
            <div v-for="(slide, index) in props.slides" :key="index" :class="optionClasses.slide">
                <slot :slide="slide" :index="index"></slot>
            </div>
        </template>
    </div>
    <!-- If wrapper is to be defined outside of the carousel component, set the `unwrapped` prop to true -->
    <template v-else-if="props.unwrapped && !useEmblaAsFallback">
        <template v-if="slots.slides">
            <slot name="slides"></slot>
        </template>
        <template v-else-if="props.slides && props.slides.length">
            <div v-for="(slide, index) in props.slides" :key="index" :class="optionClasses.slide">
                <slot :slide="slide" :index="index"></slot>
            </div>
        </template>
    </template>
    <template v-else-if="useEmblaAsFallback">
        <!-- Embla JS fallback content goes here -->
        <Embla v-if="props.slides" :slides="props.slides" :options="{ markers: props.markers, buttons: props.buttons }" />
        <Embla v-else-if="slots.slides">
            <template #slides>
                <slot name="slides"></slot>
            </template>
        </Embla>
    </template>
</template>