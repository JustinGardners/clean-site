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
    <MyAccountWrap heading="eAudiobook Library">
        <template #mainDescription>
            <p>Your eAudiobook orders are listed below. You can download an eAudiobook file from here if you were unable to download it at the time of placing your order. There is no limited to the number of times you can download the file, but the link is valid for one year from the original date of purchase. You can listen to eAudiobooks on the media player of your choice.</p>
        </template>
    </MyAccountWrap>
</template>