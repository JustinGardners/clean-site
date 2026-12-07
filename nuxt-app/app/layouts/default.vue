<script setup lang="ts">

const route = useRoute()

const checkoutRoute = route.path.includes('/checkout')

const isLoggedIn = useState<boolean>('loggedIn');

</script>

<template>
    <div id="backgroundClicker"></div>
    <div id="outerWrap">
        <div id="wrap">
            <PageLoggedInTopMenuBar username="Justin" v-if="isLoggedIn && !checkoutRoute" />
            <PageCheckoutHeader v-if="checkoutRoute" />
            <PageHeader v-else />
            <main id="main-section">
                <slot />
            </main>
            <PageFooter />
        </div>
    </div>

</template>