<script setup lang="ts">
import loggedIn from './middleware/loggedIn';

const logInState = useState<boolean>('loggedIn', () => false);
const username = useState<string>('username', () => 'Justin');
const basket = useBasket();
// const route = useRoute();

</script>

<template>
  <NuxtLayout>
    <NuxtPage />
    <!-- <pre class="tw:fixed tw:bg-primary/95">{{ route }}</pre> -->
     <div class="tw:fixed tw:right-sm tw:bottom-sm tw:flex tw:gap-x-2">
      <Button size="sm" type="outline" @click="logInState = !logInState" :label="logInState ? 'Log me out' : 'Log me in'" />
      <Button v-if="basket.length > 0" @click="basket = []" size="sm" type="outline">Clear basket</Button>
     </div>
  </NuxtLayout>
</template>
