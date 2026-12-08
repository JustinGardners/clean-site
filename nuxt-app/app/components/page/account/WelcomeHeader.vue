<script setup lang="ts">

defineProps<{
    username: string
}>()

</script>

<template>
    <div class="container-md my-account-header">
            <h2>Hi {{ username }}, welcome to your account</h2>
    </div>
</template>