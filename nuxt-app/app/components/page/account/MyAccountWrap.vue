<script setup lang="ts">

type Props = {
    heading?: string;
}

const { heading } = defineProps<Props>();

const slots = useSlots();

</script>

<template>
    <div class="myAccountWrap">
        <div class="myAccountContents">
            <div class="myAccountHeader">
                <Heading size="2xl" v-if="heading">{{ heading }}</Heading>
                <div v-if="'mainDescription' in slots" class="mainDescription">
                    <slot name="mainDescription" />
                </div>
            </div>
            <slot />
        </div>
        <slot name="account-contents-end" />
    </div>
</template>