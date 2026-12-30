<script setup lang="ts">
import type { CarouselProps } from '~/types';

import Embla from './Embla.vue';
const carouselRef = ref<HTMLDivElement | null>(null);

const slots = useSlots();

const props = withDefaults(defineProps<CarouselProps>(), {
    id: '',
    slides: () => [],
    markers: false,
    buttons: false,
    emblaFallback: true,
    unwrapped: false,
});

///// TODO - Add opinioned computed column widths based on props.columns - seee LayoutGrid.vue for reference

const useEmblaAsFallback = ref(false);

const optionClasses = computed(() => {
    return {
        carousel: ['carousel', props.id ? `tw:[--carousel-anchor-name:--${props.id}] test` : '', props.classes?.carousel, props.markers ? 'carousel--scroll-markers' : '', props.buttons ? 'carousel--scroll-buttons' : '', props.buttonPosition ? `carousel--scroll-buttons-${props.buttonPosition}` : ''],
        slide: ['carousel__slide', props.classes?.slide]
    }
});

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
        :class="optionClasses.carousel"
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