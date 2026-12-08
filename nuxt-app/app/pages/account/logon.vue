<script setup lang="ts">

const isLoggedIn = useState<boolean>('loggedIn');
const router = useRouter();

watch(isLoggedIn, (newValue) => {
    if (newValue) {
        router.push('/account');
    }
});

</script>

<template>
<PageAccountLogin v-if="!isLoggedIn" />
</template>