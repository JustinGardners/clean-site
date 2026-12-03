<script setup lang="ts">
defineEmits<{
  (e: 'add-to-basket'): void;
}>();
</script>

<template>
  <Button size="lg" modifier="wide" class="infoWrap__add-btn" @click="$emit('add-to-basket')">Add to basket</Button>
</template>

