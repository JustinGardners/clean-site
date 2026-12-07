<script setup lang="ts">
import AsideMenuVOne from './AsideMenuVOne.vue'
import AsideMenuVTwo from './AsideMenuVTwo.vue'

type Version = 'v1' | 'v2';

const menuVersion = ref<Version>('v2');

</script>

<template>
    <div class="leftNav">
        <div class="navSection">
            <div class="navSectionItem">
                <div class="adminNav">
                    <AsideMenuVOne v-if="menuVersion === 'v1'" />
                    <AsideMenuVTwo v-if="menuVersion === 'v2'" />
                </div>
            </div>
        </div>
    </div>
</template>