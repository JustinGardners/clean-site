import type { BasketItem } from '~/types'

export default function useBasket() {
  return useState<BasketItem[]>('basket', () => [])
}
