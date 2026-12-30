<script setup lang="ts">
import type { LayoutGridProps } from '~/types/index'
import CssCarousel from '~/components/carousel/CssCarousel.vue'

const { type, columns, columnGap, minColumnWidth, minColumnWidthUnit = 'ch', autoRepeat } = defineProps<LayoutGridProps>() 

const slots = useSlots()
const attrs = useAttrs()

const classes = computed(() => attrs.class ?? '') // maybe revert back to prop for dynamic resolutions???

const layoutClass = computed(() => {
    if((slots.default?.length || 0) % 2 === 0 && (!type)) {
        return 'flex-layout-grid'
    } else if(type) {
        return type === 'flex' ? 'flex-layout-grid' : 'layout-grid'
    } else {
        return 'layout-grid'
    }
})

const autoRepeatClass = computed(() => {
    if(autoRepeat) {
        return autoRepeat === 'fill' ? `tw:[--layout-grid-auto-repeat:auto-fill]`: ''
    }
})

const noOfColumns = computed(() => {
    if(columns && layoutClass.value === 'layout-grid') {
        const noOfCols = (() => {
            switch (columns) {
                case 1:
                    return `tw:column-count-1`
                    break;
                case 2:
                    return `tw:column-count-2`
                    break;
                case 3:
                    return `tw:column-count-3`
                    break;
                case 4:
                    return `tw:@xl:column-count-4`
                    break;
                case 5:
                    return `tw:@xl:column-count-5`
                    break;
                case 6:
                    return `tw:column-count-3 tw:@md:column-count-4 tw:@2xl:column-count-6`
                    break;
                case 7:
                    return `tw:column-count-3 tw:@2xl:column-count-7`
                    break;
                case 8:
                    return `tw:column-count-3 tw:@md:column-count-4 tw:@2xl:column-count-6 tw:@5xl:column-count-8`
                    break;
                case 9:
                    return `tw:@3xl:column-count-9`
                    break;
                case 10:
                    return `tw:@3xl:column-count-10`
                    break;
                case 11:
                    return `tw:@3xl:column-count-11`
                    break;
                case 12:
                    return `tw:@3xl:column-count-12`
                    break;
            
                default:
                    break;
            }
        })()
        return `layout-grid--column-count ${noOfCols}`
    }
    return null
})

const columnGapClass = computed(() => {
    const gap = (() => {
        switch (columnGap) {
            case 'sm':
                return 'tw:layout-gap-sm'
            case 'md':
                return 'tw:layout-gap-md'
            case 'lg':
                return 'tw:layout-gap-lg'
            case 'xl':
                return 'tw:layout-gap-xl'
            case '2xl':
                return 'tw:layout-gap-2xl'
            case '3xl':
                return 'tw:layout-gap-3xl'
            case '4xl':
                return 'tw:layout-gap-4xl'
            case '5xl':
                return 'tw:layout-gap-5xl'
            case '6xl':
                return 'tw:layout-gap-6xl'
            default:
                return ''
        }
    })()
    return gap
}) 

const computedLayoutStyle = computed(() => {
    return {
        '--layout-column-min': minColumnWidth != null ? `${minColumnWidth}${minColumnWidthUnit}` : undefined
    }
})

const computedLayoutClass = computed(() => {
    return cn([layoutClass.value, columnGapClass.value, noOfColumns.value, autoRepeatClass.value])
})

</script>

<template>
    <template v-if="carousel && carousel === 'css'">
        <CssCarousel
            :style="computedLayoutStyle"
            :class="[computedLayoutClass.replace('layout-grid', 'flex-layout-grid'), 'tw:flex-nowrap tw:*:shrink-0']"
            :markers="carouselOptions && 'markers' in carouselOptions ? carouselOptions.markers : undefined"
            :buttons="carouselOptions && 'buttons' in carouselOptions ? carouselOptions.buttons : undefined"
        >
            <template #slides>
                <slot />
            </template>
        </CssCarousel>
    </template>    
    <template v-else-if="carousel && carousel === 'embla'">
    
    </template>
    <div v-else :style="{...computedLayoutStyle}" :class="computedLayoutClass">
        <slot />
    </div>
</template>