<script setup lang="ts">
import type { PdpLayoutVariation } from '~/types';
import { pdpLayoutVariations } from '~/types/tokens'

const route = useRoute();

const layoutFromRoute = route.query.layout as PdpLayoutVariation | undefined;

type LayoutVariation = {
  layout: PdpLayoutVariation;
} ;

const props = defineProps<LayoutVariation>();

const layout = computed(() => {
  const layoutVariation = layoutFromRoute ? pdpLayoutVariations.includes(layoutFromRoute) ? layoutFromRoute : undefined : props.layout || 'new';
  if(layoutVariation === 'new') {
    return 'new';
  } else if (layoutVariation === 'editorial') {
    return 'editorial';
  } else {
    return null;
  }
});

const layoutState = useState('layout', () => layout.value);

</script>

<template>
  <div id="outerWrap">
    <div id="wrap">
      <PageHeader />
      <main id="main-section">
        <div class="product-page" :style="layoutState ? {'--layout': layoutState} : null">
          <div id="body">
            <slot />
          </div>
        </div>
      </main>
      <PageFooter />
    </div>
  </div>

</template>
