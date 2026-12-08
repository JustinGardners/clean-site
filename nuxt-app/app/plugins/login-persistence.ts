export default defineNuxtPlugin(() => {
  const cookie = useCookie<boolean>('loggedIn', {
    default: () => false,
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })
  const loggedIn = useState<boolean>('loggedIn', () => cookie.value)

  if (import.meta.client) {
    watch(loggedIn, (items) => {
      cookie.value = items
    }, { deep: true, flush: 'sync' })
  }
})
