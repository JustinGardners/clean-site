<script setup lang="ts">
import CssCarousel from './carousel/CssCarousel.vue'
import Embla from './carousel/Embla.vue'
import CardsImageWithInfo from '~/components/cards/ImageWithInfo.vue'
</script>

<template>
    <Block class="flow tw:flow--lg" paddingY="2xl">
        <Heading size="2xl" color="primary"> Top Paid </Heading>
        <div>
            <LayoutGrid columnCount="5" type="flex"
                class="products-counter tw:[--carousel-anchor-name:--top-paid] carousel carousel--scroll-markers carousel--scroll-buttons carousel--scroll-buttons-inline-start-block-end">
                <template v-for="(product, i) in chunkArray(populateProductArray(15), 3)" :key="i">
                    <div :data-label="`Slide ${i + 1}`" class="carousel__slide">
                        <div v-for="(subProduct, j) in product" :key="j" :style="{ '--product-index': i * 3 + j + 1 }">
                            <div class="tw:container">
                                <CardsImageWithInfo :link="subProduct.prodUrl" :title="subProduct.title" :picture="{
                                    src: subProduct.prodImages[0]?.medium,
                                }" :classes="{
                                    card: 'tw:grid-rows-subgrid tw:[--card-picture-aspect:2/3] tw:[--card-left-col:55px] tw:row-span-4 tw:flow--1',
                                    caption: 'tw:min-h-[2lh] tw:mt-cq-md',
                                    picture: 'tw:self-center',
                                    pictureImage:
                                        'tw:object-contain tw:object-bottom tw:drop-shadow-lg',
                                    price: 'heading-lg fluid tw:text-primary',
                                    title:
                                        'tw:*:line-clamp-2 tw:grid tw:grid-cols-[min-content_1fr] tw:place-items-center',
                                    ctas: 'tw:flow--cq-lg',
                                }" :config="{
                                        showConfig: false,
                                        mergeConfig: true,
                                        showAllSlots: false,
                                        fixedLayout: 'col',
                                        ctaCover: false,
                                        title: {
                                            size: 'sm',
                                            color: 'primary',
                                        },
                                    }">
                                </CardsImageWithInfo>
                            </div>
                        </div>
                    </div>
                </template>
            </LayoutGrid>
            <Embla button-position="inline-start-block-end" class="tw:[--embla-slide-width:80vw] tw:@3xl:[--embla-slide-width:20%]">
                <template #slides>
                    <template v-for="(product, i) in chunkArray(populateProductArray(15), 3)" :key="i">
                        <div :data-label="`Slide ${i + 1}`" class="embla__slide">
                            <div v-for="(subProduct, j) in product" :key="j"
                                :style="{ '--product-index': i * 3 + j + 1 }">
                                <div class="tw:container">
                                    <CardsImageWithInfo :link="subProduct.prodUrl" :title="subProduct.title" :picture="{
                                        src: subProduct.prodImages[0]?.medium,
                                    }" :classes="{
                                    card: 'tw:grid-rows-subgrid tw:[--card-picture-aspect:2/3] tw:[--card-left-col:55px] tw:row-span-4 tw:flow--1',
                                    caption: 'tw:min-h-[2lh] tw:mt-cq-md',
                                    picture: 'tw:self-center',
                                    pictureImage:
                                        'tw:object-contain tw:object-bottom tw:drop-shadow-lg',
                                    price: 'heading-lg fluid tw:text-primary',
                                    title:
                                        'tw:*:line-clamp-2 tw:grid tw:grid-cols-[min-content_1fr] tw:place-items-center',
                                    ctas: 'tw:flow--cq-lg',
                                }" :config="{
                                        showConfig: false,
                                        mergeConfig: true,
                                        showAllSlots: false,
                                        fixedLayout: 'col',
                                        ctaCover: false,
                                        title: {
                                            size: 'sm',
                                            color: 'primary',
                                        },
                                    }">
                                    </CardsImageWithInfo>
                                </div>
                            </div>
                        </div>
                    </template>

                </template>
            </Embla>
        </div>

    </Block>
</template>