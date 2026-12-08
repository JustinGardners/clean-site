<script setup lang="ts">
const props = defineProps<{
    sidebar?: boolean
}>()

const route = useRoute()

const isLoggedIn = useState<boolean>('loggedIn');
const username = useState<string>('username');

watch(isLoggedIn, (value) => {
    if (!value) {
        // Redirect to login page or handle logout
        navigateTo('/account/logon')
    }
})

</script>

<template>
    <div id="outerWrap">
        <div id="wrap">
            <PageLoggedInTopMenuBar :username="username" v-if="isLoggedIn" />
            <PageHeader />
            <main id="main-section">
                <template v-if="route.path.endsWith('forgottenpassword')">
                    <div class="myAccount" id="forgottenPassword">
                        <slot />
                    </div>
                </template>
                <template v-else>
                    <PageAccountWelcomeHeader :username="username" />
                    <div id="main">
                        <div class="container-md">
                            <div class="myAccount myAccountMain">
                                <PageAccountAsideMenu v-if="props.sidebar" />
                                <slot />
                            </div>
                        </div>
                    </div>
                </template>
            </main>
            <PageFooter />
        </div>
    </div>
</template>