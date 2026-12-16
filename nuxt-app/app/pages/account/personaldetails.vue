<script setup lang="ts">
import loggedIn from '~/middleware/loggedIn';
import MyAccountWrap from '~/components/page/account/MyAccountWrap.vue';
import PersonalDetails from '~/components/page/account/PersonalDetails.vue';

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
    <MyAccountWrap heading="Personal Details">
        <template #mainDescription>
            <p>Your personal details are listed below. You can update your information as needed.</p>
        </template>
        <PersonalDetails />
    </MyAccountWrap>
</template>