<script setup lang="ts">
const props = defineProps<{
    sidebar?: boolean
}>()

const route = useRoute()

const isLoggedIn = useState<boolean>('loggedIn');

</script>

<template>
    <div id="outerWrap">
        <div id="wrap">
            <PageLoggedInTopMenuBar username="Justin" v-if="isLoggedIn" />
            <PageHeader />
            <main id="main-section">
                <template v-if="route.path.endsWith('forgottenpassword')">
                    <div class="myAccount" id="forgottenPassword">
                        <slot />
                    </div>
                </template>
                <template v-else>                    
                    <slot />
                </template>
            </main>
            <PageFooter />
        </div>
    </div>
</template>