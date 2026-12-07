<script setup lang="ts">

definePageMeta({
    layout: 'account'
});

const isLoggedIn = useState<boolean>('loggedIn');
const username = useState<string>('username');

type LayoutOptions = 'new' | 'existing'

const landingLayout = ref<LayoutOptions>('new')

</script>

<template>
    <PageAccountLogin v-if="!isLoggedIn" />
    <template v-else>
        <div class="container-md my-account-header">
            <!-- <h1><a href="/account">My Account</a></h1> -->
             <h2>Hi {{ username }}, welcome to your account</h2>
        </div>
        <div id="main">
            <div class="container-md">
                <div class="myAccount myAccountMain">
                    <PageAccountAsideMenu />
                    <PageAccountLandingExisting v-if="landingLayout === 'existing'" />
                    <PageAccountOverview v-if="landingLayout === 'new'" />
                </div>
            </div>
        </div>
    </template>
</template>