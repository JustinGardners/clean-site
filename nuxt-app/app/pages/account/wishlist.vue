<script setup lang="ts">
import loggedIn from '~/middleware/loggedIn';
import MyAccountWrap from '~/components/page/account/MyAccountWrap.vue';

definePageMeta({
    layout: {
        name: 'account',
        props: {
            sidebar: true
        }
    },
    middleware: [loggedIn]
});

const hasWishListContent = ref(true)

</script>

<template>
    <MyAccountWrap heading="Wishlist">
        <template #mainDescription>
            <template v-if="hasWishListContent">
                <div id="wishListDetail" class="myAccountSection">

                    <div class="wishList searchResultItems list listView">

                        <div class="wishlistItem" data-productcode="9780008640316">

                            <div class="search-item search-item--inStock">
                                <div class="search-item__wrap">
                                    <div class="search-item__image"><a class="jacket-Book"
                                            href="/product/jeffrey-archer/adam-and-eve/32121474"><img
                                                alt="Adam and Eve - Book" class="img-fluid"
                                                data-src="//tmg.dmmserver.com/media/356/97800086/9780008640316.jpg"
                                                id="img-32121474"
                                                src="//tmg.dmmserver.com/media/140/97800086/9780008640316.jpg"
                                                title="Adam and Eve - Book"></a></div>
                                    <div class="search-item__info">
                                        <div class="search-item__name" data-alpine-devtools-right-click="">
                                            <h3 class="search-item__title"><a
                                                    href="/product/jeffrey-archer/adam-and-eve/32121474"
                                                    id="tit-32121474">Adam and Eve</a></h3>

                                            <h4 class="search-item__contributor"><a
                                                    href="/Search?Author=Jeffrey+Archer">Jeffrey Archer</a></h4>
                                            <div class="search-item__availability">
                                                <p class="availabilityLink inStock">In Stock<span> - usually despatched
                                                        within 24 hours</span></p>
                                            </div>
                                            <p class="search-item__format search-item__format--top">Format: <span>Book
                                                    (Hardback)</span></p>
                                        </div>
                                    </div>
                                    <div class="search-item__purchase">
                                        <div class="search-item__purchase-wrap">
                                            <div class="search-item__purchase-inner">
                                                <p class="price search-item__purchase-price">£22.00</p>

                                                <span class="search-item__purchase-availability">
                                                    <p class="availabilityLink inStock">In Stock<span> - usually
                                                            despatched within 24 hours</span></p>
                                                </span>
                                                <p class="search-item__purchase-format"><span>Book (Hardback)</span></p>
                                                <a class="button btn inStock buyBook buyButton" data-net-price="22.0000"
                                                    data-product-code="9780008640316" data-product-id="32121474"
                                                    data-product-type="Book" data-productid="32121474"
                                                    data-short-title="Adam and Eve" href="javascript:void(0)"
                                                    rel="nofollow">Add to basket</a>

                                                <span class="deliveryText"></span>
                                                <a href="javascript:void(0)" class="removeWishlistItem">Remove from
                                                    wishlist</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </template>
            <p v-else>You currently do not have any items in your wishlist.</p>
        </template>
    </MyAccountWrap>
</template>