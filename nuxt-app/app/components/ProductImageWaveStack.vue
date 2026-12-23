<script setup lang="ts" generic="T = unknown">
import type { CSSProperties } from "vue";

type WaveItemStyle = CSSProperties & {
  '--i': number;
  '--z': number;
};

type WaveItemSlot<T> = {
  item: T;
  data: T;
  index: number;
  style: WaveItemStyle;
};

const props = defineProps<{
  data?: T[];
}>();

defineSlots<{
  default(props: WaveItemSlot<T>): unknown;
  item(props: WaveItemSlot<T>): unknown;
}>();

function getItemStyle(index: number): WaveItemStyle {
  return {
    '--i': index,
    '--z': (props.data?.length ?? 0) - index,
  };
}
</script>

<template>
  <div v-if="props.data" class="book-wave tw:translate-y-[10%]" :style="{ '--total': props.data.length }">
    <template v-for="(item, index) in props.data" :key="index">
      <slot name="item" :item="item" :data="item" :index="index" :style="getItemStyle(index)">
        <slot :item="item" :data="item" :index="index" :style="getItemStyle(index)" />
      </slot>
    </template>
  </div>
</template>