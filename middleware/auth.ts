// Authentication middleware for route protection
export default defineNuxtRouteMiddleware((to, from) => {
  // Skip middleware on server-side rendering
  if (process.server) return

  const user = localStorage.getItem('user')
  const token = localStorage.getItem('auth_token')

  // Check if user is authenticated
  if (!user || !token) {
    return navigateTo('/login')
  }

  // Parse user data
  let userData
  try {
    userData = JSON.parse(user)
  } catch (error) {
    console.error('Invalid user data in localStorage')
    localStorage.removeItem('user')
    localStorage.removeItem('auth_token')
    return navigateTo('/login')
  }

  // Check if user is active
  if (userData.status !== 'active') {
    alert('Your account has been deactivated. Please contact an administrator.')
    localStorage.removeItem('user')
    localStorage.removeItem('auth_token')
    return navigateTo('/login')
  }

  // Role-based route protection
  const protectedRoutes = {
    '/users': ['manage_users'],
    '/accounting': ['manage_accounting', 'view_reports'],
    '/reports': ['view_reports'],
    '/inventory': ['manage_inventory'],
    '/products': ['manage_products']
  }

  const routePath = to.path
  const requiredPermissions = protectedRoutes[routePath]

  if (requiredPermissions) {
    const userPermissions = userData.permissions || []
    const hasPermission = requiredPermissions.some(permission => 
      userPermissions.includes(permission)
    )

    if (!hasPermission) {
      alert('You do not have permission to access this page.')
      return navigateTo('/dashboard')
    }
  }
})
