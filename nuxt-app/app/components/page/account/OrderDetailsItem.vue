<script setup lang="ts">

import type { OrderDetailsItemProps } from './OrderHistoryDetailsItem.vue';

const props = defineProps<OrderDetailsItemProps>();

const version = ref<'1' | '2'>('2');

</script>

<template>
    <div v-if="version === '1'" class="item">
        <div class="itemWrap">
            <ul>
                <li class="itemImage">
                    <a :href="props.itemLink">
                        <img :src="props.itemImageSrc" :alt="props.itemImageAlt">
                    </a>
                </li>

                <li class="itemInfo">

                    <h6><a :href="props.itemLink">{{ props.itemTitle }}</a></h6>
                    <p>{{ props.itemFormat }}</p>
                    <p>{{ props.itemAuthor }}</p>
                </li>
                <li class="status">
                    <!--Official fix for [STOR-1648] -->
                    <ul>
                        <li class="orderStatus">
                            <div class="physical-product">
                                Cancelled
                            </div>
                        </li>
                        <li class="cancelorder">
                            <!-- [STOR-1648]. can't cancel the line, so make sure it's not an ebook, and it's not already pending cancellation -->
                        </li>
                        <li class="dispatchDetails">
                        </li>
                    </ul>
                </li>
                <li class="priceQuantity">
                    <p class="price">{{ props.itemPrice }}</p>
                    <p class="quantity">{{ props.itemQuantity }}</p>
                    <p class="subtotal">{{ props.itemSubtotal }}</p>
                </li>
            </ul>
        </div>
        <div class="parcelInfo parcelinfo317246" style="display:none;">

            <strong>Parcel Information</strong>


        </div>


    </div>
    <article v-else
        class="item tw:@container tw:bg-grey-11 tw:p-lg tw:rounded-(--radius) tw:grid tw:grid-cols-[70px_1fr_min-content] tw:gap-layout-gap">
        <!-- Version 2 layout goes here -->
        <div class="item__image">
            <a :href="props.itemLink" class="tw:w-full tw:*:w-full">
                <img :src="props.itemImageSrc" :alt="props.itemImageAlt">
            </a>
        </div>
        <div class="item__info tw:grid tw:justify-items-start tw:gap-3xs tw:text-[--base-heading-color]">
            <div class="pill tw:inline-grid tw:grid-cols-[1em_1fr] tw:text-xs tw:items-center tw:gap-3xs tw:bg-primary-9 tw:text-bg-primary-9-contrast tw:px-xs tw:py-3xs tw:rounded-(--radius)">
            <span class="iconify i-bx:package" aria-hidden="true"></span>
            <span>Dispatched</span>
            </div>
            <h6 class="heading--sm"><a :href="props.itemLink">{{ props.itemTitle }}</a></h6>
            <ul class="tw:text-sm tw:fluid tw:fluid-min-xs tw:flex-wrap tw:flex tw:gap-x-2xs tw:*:items-center tw:*:before-content-[''] tw:*:before:w-1 tw:*:gap-3xs tw:*:flex tw:*:before:block tw:*:before:h-1 tw:*:before:rounded-full tw:*:before:bg-[var(--base-primary)]">
                <li class="tw:hidden! tw:@2xl:block!">Order {{ props.orderNumber }}</li>
                <li>{{ props.itemQuantity }} item</li>
                <li>{{ props.itemSubtotal }}</li>
                <li><span class="tw:hidden tw:@2xl:block">Dispatched on</span>
                    <NuxtTime class="tw:contents" :datetime="Date.now()" day="numeric" month="short" year="numeric" />
                </li>
                <li><a href="#">Track order</a></li>
            </ul>
            <!-- <p>{{ props.itemAuthor }}</p> -->
        </div>
        <div class="tw:grid tw:place-content-center">
            <!-- fluid-max-3xl not working -->
        <Button type="ghost" modifier="circle" class="tw:bg-transparent" :classes="{
            text: 'tw:text-3xl tw:fluid tw:fluid-max-2xl tw:fluid-min-xl'
        }">
            <Icon name="bx:chevron-right" />
        </Button>
        </div>
    </article>
</template>