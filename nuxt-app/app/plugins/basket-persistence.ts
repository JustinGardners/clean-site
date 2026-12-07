import type { BasketItem } from '~/types'

export default defineNuxtPlugin(() => {
  const cookie = useCookie<BasketItem[]>('basket', {
    default: () => [],
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })
  const basket = useState<BasketItem[]>('basket', () => cookie.value)

  if (import.meta.client) {
    watch(basket, (items) => {
      cookie.value = items
    }, { deep: true, flush: 'sync' })
  }
})
