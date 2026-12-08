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
    <article v-else class="item tw:bg-grey-11 tw:p-layout-gap tw:rounded-(--radius) tw:grid tw:grid-cols-[70px_1fr] tw:gap-layout-gap">
        <!-- Version 2 layout goes here -->
         <div class="item__image">
             <a :href="props.itemLink" class="tw:w-full tw:*:w-full">
                 <img :src="props.itemImageSrc" :alt="props.itemImageAlt">
             </a>         
         </div>
         <div class="item__info">
             <h6 class="heading--sm"><a :href="props.itemLink">{{ props.itemTitle }}</a></h6>
             <ul class="tw:flex tw:gap-sm">
                <li>Order {{ props.orderNumber }}</li>
                <li>{{ props.itemQuantity }} item</li>
                <li>{{ props.itemSubtotal }}</li>
                <li>Dispatched on <NuxtTime :datetime="Date.now()" day="numeric" month="long" year="numeric" /></li>
                <li><a href="#" >Track order</a></li>
             </ul>
             <!-- <p>{{ props.itemAuthor }}</p> -->
         </div>
    </article>
</template>