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
    <MyAccountWrap heading="Change Password">
        <template #mainDescription>
            <p>You can update your password here.</p>
        </template>
    </MyAccountWrap>
</template>