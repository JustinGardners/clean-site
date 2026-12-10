<script setup lang="ts">
const props = defineProps<{
    sidebar?: boolean
}>()

const isLoggedIn = useState<boolean>('loggedIn');

</script>

<template>
    <div id="outerWrap">
        <div id="wrap">
            <PageLoggedInTopMenuBar username="Justin" v-if="isLoggedIn" />
            <PageHeader />
            <Breadcrumbs :classes="'wrapper tw:py-2xs'" :items="[{ description: 'Home', url: '/' }, { description: 'Search', url: '/search' }]" />
            <main id="main-section">
                <slot />
            </main>
            <PageFooter />
        </div>
    </div>
</template>