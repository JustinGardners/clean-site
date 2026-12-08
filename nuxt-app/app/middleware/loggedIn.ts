export default defineNuxtRouteMiddleware((to) => {
  const loggedIn = useState<boolean>('loggedIn');
  if (!loggedIn.value) {
    return navigateTo('/account/logon');
  }
})