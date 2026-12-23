<script setup lang="ts">
import type { ClassValue } from 'clsx';
const carouselRef = ref<HTMLDivElement | null>(null);

const slots = useSlots();

export type CarouselProps = {
    id?: string;
    slides?: Array<any>;
    markers?: boolean;    
    buttons?: boolean;
    buttonPosition?: 'inline-start-block-end';
    jsFallback?: boolean;
    unwrapped?: boolean;
    classes?: {
        carousel?: ClassValue;
        slide?: ClassValue;
    }    
}

const props = withDefaults(defineProps<CarouselProps>(), {
    id: '',
    slides: () => [],
    markers: false,
    buttons: false,
    jsFallback: false,
    unwrapped: false,
});

const cssCarouselNotSupported = ref(false);

const optionClasses = computed(() => {
    return {
        carousel: ['carousel', props.id ? `tw:[--carousel-anchor-name:--${props.id}] test` : '', props.classes?.carousel, props.markers ? 'carousel--scroll-markers' : '', props.buttons ? 'carousel--scroll-buttons' : '', props.buttonPosition ? `carousel--scroll-buttons-${props.buttonPosition}` : ''],
        slide: ['carousel__slide', props.classes?.slide]
    }
});



const isSupported = computed(() => carouselRef.value && props.jsFallback && !CSS.supports("selector(::scroll-marker)"));

onMounted(() => {
    if (isSupported.value) {
        // Initialize carousel JS fallback logic here if needed
        cssCarouselNotSupported.value = true;
        /// TODO
    }
});                                                                                                                                                         

</script>

<template>
    <div 
        v-if="!props.unwrapped"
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
    <template v-else>
        <template v-if="slots.slides">
            <slot name="slides"></slot>
        </template>
        <template v-else-if="props.slides && props.slides.length">
            <div v-for="(slide, index) in props.slides" :key="index" :class="optionClasses.slide">
                <slot :slide="slide" :index="index"></slot>
            </div>
        </template>
    </template>
</template>