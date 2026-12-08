<script setup lang="ts">
import MyAccountWrap from './MyAccountWrap.vue';
import OrderDetailsItem from './OrderDetailsItem.vue';

</script>

<template>
    <MyAccountWrap heading="Latest Orders">
        <template #mainDescription>
            <p>It is important that you keep your details with us up to date in case we need to contact you with
                regards to your orders.</p>
        </template>
        <div class="myAccountMain">
            <ul>

                <li class="header">
                    <ul>
                        <li class="orderNumber">Order number</li>
                        <li class="orderDate">Date</li>
                        <li class="orderQuantity">Qty</li>
                        <li class="orderPrice">Price</li>
                        <li class="orderShowLine"></li>
                    </ul>
                </li>

                <OrderDetailsItem
                    :orderNumber="'T317246123'"
                    :orderDate="'03/09/2026 08:00:32'"
                    :orderQuantity="1"
                    :itemLink="'/product/kate-milner/nowhere-to-call-home/26093139'"
                    :itemImageSrc="'https://tmg.dmmserver.com/media/140/97817811/9781781129579.jpg'"
                    :itemImageAlt="'Nowhere to Call Home'"
                    :itemTitle="'Nowhere to Call Home'"
                    :itemFormat="'Book - Paperback / softback'"
                    :itemAuthor="'Kate Milner'"
                    :itemPrice="'£9.49'"
                    :itemQuantity="1"
                    :itemSubtotal="'£9.49'"
                    :deliveryCost="'£2.50'"
                    :orderTotalPrice="'£9.49'"
                />

                


            </ul>

        </div>
    </MyAccountWrap>
</template>