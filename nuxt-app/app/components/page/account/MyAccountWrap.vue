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
                <h2 v-if="heading">{{heading}}</h2>
                <div v-if="'mainDescription' in slots" class="mainDescription">
                    <slot name="mainDescription" />
                </div>
            </div>
            <slot />
        </div>
    </div>
</template>