// Permissions composable for role-based access control
export const usePermissions = () => {
  
  // Get current user from localStorage
  const getCurrentUser = () => {
    if (process.server) return null
    
    try {
      const user = localStorage.getItem('user')
      return user ? JSON.parse(user) : null
    } catch (error) {
      console.error('Error parsing user data:', error)
      return null
    }
  }

  // Check if user has a specific permission
  const hasPermission = (permission: string): boolean => {
    const user = getCurrentUser()
    if (!user) return false
    
    const userPermissions = user.permissions || []
    return userPermissions.includes(permission)
  }

  // Check if user has any of the specified permissions
  const hasAnyPermission = (permissions: string[]): boolean => {
    return permissions.some(permission => hasPermission(permission))
  }

  // Check if user has all of the specified permissions
  const hasAllPermissions = (permissions: string[]): boolean => {
    return permissions.every(permission => hasPermission(permission))
  }

  // Check if user has a specific role
  const hasRole = (role: string): boolean => {
    const user = getCurrentUser()
    if (!user) return false
    
    return user.role === role
  }

  // Check if user is admin (Super Admin or Manager)
  const isAdmin = (): boolean => {
    return hasRole('Super Admin') || hasRole('Manager')
  }

  // Check if user is super admin
  const isSuperAdmin = (): boolean => {
    return hasRole('Super Admin')
  }

  // Get user's role
  const getUserRole = (): string | null => {
    const user = getCurrentUser()
    return user ? user.role : null
  }

  // Get user's permissions
  const getUserPermissions = (): string[] => {
    const user = getCurrentUser()
    return user ? (user.permissions || []) : []
  }

  // Permission definitions  // Role-based permissions - Fixed according to user requirements
  const rolePermissions: { [key: string]: string[] } = {
    'Super Admin': [
      'manage_users',
      'manage_roles', 
      'manage_accounting',
      'view_reports',
      'export_data',
      'manage_products',
      'process_sales',
      'manage_inventory',
      'view_dashboard'
    ],
    'Manager': [
      'manage_products',
      'process_sales',
      'manage_inventory', 
      'view_reports',
      'export_data',
      'view_dashboard'
    ],
    'Cashier': [
      'process_sales',
      'view_dashboard'
    ]
  }

  // Navigation items with permission requirements
  const getNavigationItems = () => {
    const items = [
      {
        label: 'Dashboard',
        to: '/dashboard',
        icon: 'pi pi-home',
        permission: 'view_dashboard'
      },
      {
        label: 'POS',
        to: '/pos',
        icon: 'pi pi-shopping-cart',
        permission: 'process_sales'
      },
      {
        label: 'Products',
        to: '/products',
        icon: 'pi pi-box',
        permission: 'manage_products'
      },
      {
        label: 'Inventory',
        to: '/inventory',
        icon: 'pi pi-warehouse',
        permission: 'manage_inventory'
      },
      {
        label: 'Accounting',
        to: '/accounting',
        icon: 'pi pi-calculator',
        permission: 'manage_accounting'
      },
      {
        label: 'Reports',
        to: '/reports',
        icon: 'pi pi-chart-bar',
        permission: 'view_reports'
      },
      {
        label: 'Users',
        to: '/users',
        icon: 'pi pi-users',
        permission: 'manage_users'
      }
    ]

    // Filter items based on user permissions
    return items.filter(item => hasPermission(item.permission))
  }

  // Check if user can access a specific route
  const canAccessRoute = (route: string): boolean => {
    const routePermissions: { [key: string]: string[] } = {
      '/dashboard': ['view_dashboard'],
      '/pos': ['process_sales'],
      '/products': ['manage_products'],
      '/inventory': ['manage_inventory'],
      '/accounting': ['manage_accounting'],
      '/reports': ['view_reports'],
      '/users': ['manage_users']
    }

    const requiredPermissions = routePermissions[route]
    if (!requiredPermissions) return true // Public route

    return hasAnyPermission(requiredPermissions)
  }

  // Get user display info
  const getUserDisplayInfo = () => {
    const user = getCurrentUser()
    if (!user) return null

    return {
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar || null,
      initials: user.name ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase() : '?'
    }
  }

  // Mock login function for development
  const mockLogin = (role: 'Super Admin' | 'Manager' | 'Cashier' = 'Manager') => {
    const mockUsers = {
      'Super Admin': {
        id: 1,
        name: 'John Admin',
        email: 'admin@nelium.com',
        role: 'Super Admin',
        status: 'active',
        permissions: rolePermissions['Super Admin']
      },
      'Manager': {
        id: 2,
        name: 'Jane Manager', 
        email: 'manager@nelium.com',
        role: 'Manager',
        status: 'active',
        permissions: rolePermissions['Manager']
      },
      'Cashier': {
        id: 3,
        name: 'Bob Cashier',
        email: 'cashier@nelium.com', 
        role: 'Cashier',
        status: 'active',
        permissions: rolePermissions['Cashier']
      }
    }

    const user = mockUsers[role]
    if (process.client) {
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('auth_token', 'mock-token-' + Date.now())
    }
    
    return user
  }

  return {
    getCurrentUser,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    hasRole,
    isAdmin,
    isSuperAdmin,
    getUserRole,
    getUserPermissions,
    getNavigationItems,
    canAccessRoute,
    getUserDisplayInfo,
    mockLogin,
    rolePermissions
  }
}
