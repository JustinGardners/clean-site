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
</script>

<template>
    <MyAccountWrap heading="Addresses">
        <template #mainDescription>
            <p>You currently do not have any saved addresses.</p>
        </template>
    </MyAccountWrap>
</template>