import type { EmblaOptionsType } from 'embla-carousel'
import type { EmblaOptionsTypeExtended } from '../types'

const defaultEmblaOptions = new Map<number, EmblaOptionsType>([
  [8, {
    slidesToScroll: 3,
    align: 'start',
    breakpoints: {
      '(width >= 28rem)': { slidesToScroll: 4 },
      '(width >= 36rem)': { slidesToScroll: 6 },
    },
  }],
])

export const getDefaultEmblaOptions = (columns?: number) =>
  columns === undefined ? null : defaultEmblaOptions.get(columns) ?? null

export const resolveEmblaOptions = (options?: EmblaOptionsTypeExtended): EmblaOptionsTypeExtended => {
  const defaults = getDefaultEmblaOptions(options?.columns)
  const breakpoints = { ...defaults?.breakpoints }

  for (const [query, breakpoint] of Object.entries(options?.breakpoints ?? {})) {
    breakpoints[query] = { ...breakpoints[query], ...breakpoint }
  }

  return {
    ...defaults,
    ...options,
    ...(defaults?.breakpoints || options?.breakpoints ? { breakpoints } : {}),
  }
}
