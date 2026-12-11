import * as bootstrap from 'bootstrap/dist/js/bootstrap.esm.min.js';
export default defineNuxtPlugin(nuxtApp => {
  return {
    provide: {
      bootstrap: bootstrap
    }
  }
})