<script setup lang="ts">
import loggedIn from '~/middleware/loggedIn';

definePageMeta({
    layout: {
        name: 'account',
        props: {
            sidebar: true
        }
    },
    middleware: [loggedIn]
});

const isLoggedIn = useState<boolean>('loggedIn');

type LayoutOptions = 'new' | 'existing'

const landingLayout = ref<LayoutOptions>('new')

</script>

<template>
    <template v-if="isLoggedIn">
        <PageAccountLandingExisting v-if="landingLayout === 'existing'" />
        <PageAccountOverview v-if="landingLayout === 'new'" />
    </template>
    <template v-else>
        <p>Please log in to access your account. <NuxtLink to="/account/logon">Log in or create your account here</NuxtLink> if not redirected.</p>
    </template>
</template>