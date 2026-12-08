<script setup lang="ts">
import OrderDetailsItem from './OrderDetailsItem.vue';

export type OrderDetailsItemProps = {
    orderNumber: string;
    orderDate: string;
    orderQuantity: number;
    orderTotalPrice: string;
    itemImageSrc: string;
    itemImageAlt: string;
    itemLink: string;
    itemTitle: string;
    itemFormat: string;
    itemAuthor: string;
    itemPrice: string;
    itemQuantity: number;
    itemSubtotal: string;
    paymentMethod?: string;
    deliveryAddress?: {
        address1: string;
        town: string;
        county: string;
        postcode: string;
    };
    deliveryCost?: string;
};

const props = defineProps<OrderDetailsItemProps>();

const id = computed(() => props.orderNumber.substring(1, 6));
const orderId = computed(() => 'order' + id.value + 'p');
const toggleId = computed(() => 'toggle' + id.value);

const isExpanded = ref(false);

const toggleOrderHistory = () => {
    isExpanded.value = !isExpanded.value;
}

</script>


<template>
    <li :id="orderId" class="history">
        <ul class="orderDetails">
            <li class="orderNumber">{{ props.orderNumber }}</li>
            <li class="orderDate">{{ props.orderDate }}</li>
            <li class="orderQuantity">{{ props.orderQuantity }}</li>
            <li class="orderTotalPrice">{{ props.orderTotalPrice }}</li>
            <li class="order"><a :id="toggleId" href="javascript:void(0)"
                    @click="toggleOrderHistory()" data-hidetext="Hide Order"
                    data-showtext="Show Order">Show Order</a></li>
            <li class="images">
                <ul class="itemCount1">
                    <li class="itemImage">
                        <img :src="props.itemImageSrc"
                            :alt="props.itemImageAlt">
                    </li>
                </ul>
            </li>
        </ul>

        <div :id="orderId" class="prevOrderDetails" v-show="isExpanded">
            <div class="orderWrap">
                <div class="orderDetails">
                    <div class="supportedWrap">
                        <h5>Order Details</h5>
                    </div>
                    <div class="orderInfo">
                        <p>Order Number: <span>{{ props.orderNumber }}</span></p>
                        <p>Date Ordered: <span>{{ props.orderDate }}</span></p>

                    </div>
                </div>

                <OrderDetailsItem
                    :orderNumber="props.orderNumber"
                    :orderDate="props.orderDate"
                    :orderQuantity="props.orderQuantity"
                    :orderTotalPrice="props.orderTotalPrice"
                    :itemImageSrc="props.itemImageSrc"
                    :itemImageAlt="props.itemImageAlt"
                    :itemLink="props.itemLink"
                    :itemTitle="props.itemTitle"
                    :itemFormat="props.itemFormat"
                    :itemAuthor="props.itemAuthor"
                    :itemPrice="props.itemPrice"
                    :itemQuantity="props.itemQuantity"
                    :itemSubtotal="props.itemSubtotal"
                />


                <div class="orderTotal ">
                    <div class="paymentDelivery">
                        <p class="paymentMethod">Payment Method: <span>Credit/debit card</span></p>
                        <p class="deliveryAddress">
                            Delivery Address: <span class="address1">1 OXENDEAN GARDENS, </span>

                            <span class="town">EASTBOURNE, </span><span class="county">EAST SUSSEX,
                            </span><span class="postcode">BN22 0RP </span>
                        </p>
                        <div class="deliverySmsNumber">SMS Updates: <span
                                class="deliverySmsNumberValue">07772935122</span></div>

                        <p class="billingAddress">
                            Billing Address: <span class="address1">1 OXENDEAN GARDENS, </span>
                            <span class="town">EASTBOURNE, </span><span class="county">EAST SUSSEX,
                            </span><span class="postcode">BN22 0RP </span>
                        </p>


                    </div>

                    <div class="pricing">

                        <p class="delivery">Standard Delivery: <span>{{ props.deliveryCost }}</span></p>


                        <p class="orderTotal">Order Total: <span>{{ props.orderTotalPrice }}</span></p>


                    </div>

                </div>
            </div>
        </div>

    </li>
</template>