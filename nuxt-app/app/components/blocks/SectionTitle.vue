<script setup lang="ts">
defineProps<{
  title: string;
  viewMoreUrl?: string;
}>();
</script>

<template>
  <div class="section-title">
    <h2>{{ title }}</h2>

    <NuxtLink v-if="viewMoreUrl" :to="viewMoreUrl"> View More </NuxtLink>
  </div>
</template>
