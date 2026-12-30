<script setup lang="ts">
import type { LayoutGridProps } from '~/types/index'
import CssCarousel from '~/components/carousel/CssCarousel.vue'
import useColumns from '~/composables/useColumns';
const { getColumnCount } = useColumns();
const { type, columns, columnGap, minColumnWidth, minColumnWidthUnit = 'ch', autoRepeat, carouselOptions } = defineProps<LayoutGridProps>()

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
                    return getColumnCount(1)
                    break;
                case 2:
                    return getColumnCount(2)
                    break;
                case 3:
                    return getColumnCount(3)
                    break;
                case 4:
                    return getColumnCount(4)
                    break;
                case 5:
                    return getColumnCount(5)
                    break;
                case 6:
                    return getColumnCount(6)
                    break;
                case 7:
                    return getColumnCount(7)
                    break;
                case 8:
                    return getColumnCount(8)
                    break;
                case 9:
                    return getColumnCount(9)
                    break;
                case 10:
                    return getColumnCount(10)
                    break;
                case 11:
                    return getColumnCount(11)
                    break;
                case 12:
                    return getColumnCount(12)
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

const emblaOptions = computed(() => columns !== undefined
    ? { ...carouselOptions, columns }
    : carouselOptions
)

</script>

<template>
    <template v-if="carousel && carousel === 'css'">
        <CssCarousel
            :class="[cn([columnGapClass, 'flex-layout-grid tw:flex-nowrap tw:*:shrink-0'])]"
            :markers="carouselOptions && 'markers' in carouselOptions ? carouselOptions.markers : undefined"
            :buttons="carouselOptions && 'buttons' in carouselOptions ? carouselOptions.buttons : undefined"
            :buttonPosition="carouselOptions && 'buttonPosition' in carouselOptions ? carouselOptions.buttonPosition : undefined"
            :id="carouselOptions && 'id' in carouselOptions ? carouselOptions.id : undefined"
            :columns="columns"
        >
            <template #slides>
                <slot />
            </template>
        </CssCarousel>
    </template>    
    <template v-else-if="carousel && carousel === 'embla'">
        <!-- Do embla carousel -->
         <CarouselEmbla
            :class="[cn([columnGapClass, 'flex-layout-grid tw:flex-nowrap tw:*:shrink-0'])]"
            :options="emblaOptions"
        >
            <template #slides>
                <slot />
            </template>
        </CarouselEmbla>
    </template>
    <div v-else :style="{...computedLayoutStyle}" :class="computedLayoutClass">
        <slot />
    </div>
</template>