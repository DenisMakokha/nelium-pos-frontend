<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header with User Info and Logout -->
      <div class="mb-8">
        <div class="flex justify-between items-start">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">{{ roleBasedTitle }}</h1>
            <p class="text-gray-600 mt-2">{{ roleBasedSubtitle }}</p>
            <div class="mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium" :class="roleColorClass">
              <i :class="roleIcon" class="mr-2"></i>
              {{ currentUser?.role || 'User' }}
            </div>
          </div>
          
          <!-- User Menu -->
          <div class="flex items-center space-x-4">
            <div class="text-right">
              <div class="text-sm font-medium text-gray-900">{{ currentUser?.name || 'User' }}</div>
              <div class="text-xs text-gray-500">{{ currentUser?.email || '' }}</div>
            </div>
            <div class="flex items-center space-x-2">
              <button
                @click="navigateToLanding"
                class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <i class="pi pi-home mr-2"></i>
                Home
              </button>
              <button
                @click="logout"
                class="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
              >
                <i class="pi pi-sign-out mr-2"></i>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Role-Based Quick Access Modules -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        <NuxtLink 
          v-for="module in availableModules" 
          :key="module.to"
          :to="module.to" 
          class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-blue-300 transform hover:-translate-y-1"
        >
          <div class="flex items-center mb-4">
            <div class="p-3 rounded-lg" :class="module.bgColor">
              <i :class="[module.icon, module.iconColor]" class="text-2xl"></i>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-semibold text-gray-900">{{ module.title }}</h3>
              <p class="text-gray-600 text-sm">{{ module.description }}</p>
            </div>
          </div>
          <div v-if="module.stats" class="mt-4 pt-4 border-t border-gray-100">
            <div class="flex justify-between items-center text-sm">
              <span class="text-gray-500">{{ module.stats.label }}</span>
              <span class="font-semibold" :class="module.stats.color">{{ module.stats.value }}</span>
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Role-Specific Content -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Quick Actions -->
        <div class="bg-white rounded-lg shadow">
          <div class="p-6 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">{{ quickActionsTitle }}</h3>
          </div>
          <div class="p-6">
            <div class="space-y-4">
              <button
                v-for="action in quickActions"
                :key="action.label"
                @click="action.action"
                class="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div class="flex items-center">
                  <i :class="[action.icon, action.iconColor]" class="text-xl mr-3"></i>
                  <div class="text-left">
                    <div class="font-medium text-gray-900">{{ action.label }}</div>
                    <div class="text-sm text-gray-500">{{ action.description }}</div>
                  </div>
                </div>
                <i class="pi pi-chevron-right text-gray-400"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Role-Specific Stats -->
        <div class="bg-white rounded-lg shadow">
          <div class="p-6 border-b border-gray-200">
            <h3 class="text-lg font-medium text-gray-900">{{ statsTitle }}</h3>
          </div>
          <div class="p-6">
            <div class="space-y-6">
              <div v-for="stat in roleStats" :key="stat.label" class="flex items-center justify-between">
                <div class="flex items-center">
                  <div class="p-2 rounded-lg" :class="stat.bgColor">
                    <i :class="[stat.icon, stat.iconColor]" class="text-lg"></i>
                  </div>
                  <div class="ml-3">
                    <div class="text-sm font-medium text-gray-900">{{ stat.label }}</div>
                    <div class="text-xs text-gray-500">{{ stat.description }}</div>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-lg font-semibold" :class="stat.valueColor">{{ stat.value }}</div>
                  <div v-if="stat.change" class="text-xs" :class="stat.changeColor">{{ stat.change }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Role-Specific Notifications -->
      <div v-if="roleNotifications.length > 0" class="mt-8 bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-lg font-medium text-gray-900">Notifications</h3>
        </div>
        <div class="p-6">
          <div class="space-y-4">
            <div v-for="notification in roleNotifications" :key="notification.id" class="flex items-start p-4 rounded-lg" :class="notification.bgColor">
              <i :class="[notification.icon, notification.iconColor]" class="text-xl mr-3 mt-0.5"></i>
              <div class="flex-1">
                <div class="font-medium" :class="notification.titleColor">{{ notification.title }}</div>
                <div class="text-sm mt-1" :class="notification.textColor">{{ notification.message }}</div>
                <div v-if="notification.action" class="mt-2">
                  <button @click="notification.action.handler" class="text-sm font-medium" :class="notification.action.color">
                    {{ notification.action.label }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { usePermissions } from '~/composables/usePermissions'

const { getCurrentUser, hasPermission } = usePermissions()

// Get current user
const currentUser = computed(() => getCurrentUser())

// Role-based titles and content
const roleBasedTitle = computed(() => {
  const role = currentUser.value?.role
  switch (role) {
    case 'Super Admin':
      return 'Admin Dashboard'
    case 'Manager':
      return 'Manager Dashboard'
    case 'Cashier':
      return 'Cashier Dashboard'
    default:
      return 'Dashboard'
  }
})

const roleBasedSubtitle = computed(() => {
  const role = currentUser.value?.role
  switch (role) {
    case 'Super Admin':
      return 'Complete system oversight and management'
    case 'Manager':
      return 'Operations management and reporting'
    case 'Cashier':
      return 'Point of sale operations'
    default:
      return 'Welcome to Nelium POS Suite'
  }
})

const roleColorClass = computed(() => {
  const role = currentUser.value?.role
  switch (role) {
    case 'Super Admin':
      return 'bg-red-100 text-red-800'
    case 'Manager':
      return 'bg-green-100 text-green-800'
    case 'Cashier':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
})

const roleIcon = computed(() => {
  const role = currentUser.value?.role
  switch (role) {
    case 'Super Admin':
      return 'pi pi-shield'
    case 'Manager':
      return 'pi pi-user-edit'
    case 'Cashier':
      return 'pi pi-user'
    default:
      return 'pi pi-user'
  }
})

// Available modules based on role permissions
const availableModules = computed(() => {
  const modules = []
  
  // POS - Available to all roles
  if (hasPermission('process_sales')) {
    modules.push({
      title: 'Point of Sale',
      description: 'Process customer transactions',
      to: '/pos',
      icon: 'pi pi-shopping-cart',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100',
      stats: {
        label: 'Today\'s Sales',
        value: '$2,847',
        color: 'text-blue-600'
      }
    })
  }

  // Products - Manager and Super Admin only
  if (hasPermission('manage_products')) {
    modules.push({
      title: 'Products',
      description: 'Manage product catalog',
      to: '/products',
      icon: 'pi pi-box',
      iconColor: 'text-green-600',
      bgColor: 'bg-green-100',
      stats: {
        label: 'Total Products',
        value: '1,247',
        color: 'text-green-600'
      }
    })
  }

  // Inventory - Manager and Super Admin only
  if (hasPermission('manage_inventory')) {
    modules.push({
      title: 'Inventory',
      description: 'Track stock levels',
      to: '/inventory',
      icon: 'pi pi-warehouse',
      iconColor: 'text-purple-600',
      bgColor: 'bg-purple-100',
      stats: {
        label: 'Low Stock Items',
        value: '23',
        color: 'text-red-600'
      }
    })
  }

  // Reports - Manager and Super Admin only
  if (hasPermission('view_reports')) {
    modules.push({
      title: 'Reports',
      description: 'Business analytics',
      to: '/reports',
      icon: 'pi pi-chart-bar',
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-100',
      stats: {
        label: 'This Month',
        value: '+12.5%',
        color: 'text-green-600'
      }
    })
  }

  // Accounting - Super Admin only
  if (hasPermission('manage_accounting')) {
    modules.push({
      title: 'Accounting',
      description: 'Financial management',
      to: '/accounting',
      icon: 'pi pi-calculator',
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
      stats: {
        label: 'Monthly Revenue',
        value: '$45,230',
        color: 'text-indigo-600'
      }
    })
  }

  // Users - Super Admin only
  if (hasPermission('manage_users')) {
    modules.push({
      title: 'Users',
      description: 'User management',
      to: '/users',
      icon: 'pi pi-users',
      iconColor: 'text-pink-600',
      bgColor: 'bg-pink-100',
      stats: {
        label: 'Active Users',
        value: '12',
        color: 'text-pink-600'
      }
    })
  }

  return modules
})

// Role-specific quick actions
const quickActionsTitle = computed(() => {
  const role = currentUser.value?.role
  switch (role) {
    case 'Super Admin':
      return 'Admin Actions'
    case 'Manager':
      return 'Management Actions'
    case 'Cashier':
      return 'Quick Actions'
    default:
      return 'Quick Actions'
  }
})

const quickActions = computed(() => {
  const role = currentUser.value?.role
  const actions = []

  if (role === 'Cashier') {
    actions.push(
      {
        label: 'New Sale',
        description: 'Start a new transaction',
        icon: 'pi pi-plus-circle',
        iconColor: 'text-blue-600',
        action: () => navigateTo('/pos')
      },
      {
        label: 'View Products',
        description: 'Browse product catalog',
        icon: 'pi pi-search',
        iconColor: 'text-green-600',
        action: () => navigateTo('/pos')
      }
    )
  } else if (role === 'Manager') {
    actions.push(
      {
        label: 'Daily Report',
        description: 'View today\'s sales summary',
        icon: 'pi pi-chart-line',
        iconColor: 'text-blue-600',
        action: () => navigateTo('/reports')
      },
      {
        label: 'Stock Check',
        description: 'Review inventory levels',
        icon: 'pi pi-warehouse',
        iconColor: 'text-purple-600',
        action: () => navigateTo('/inventory')
      },
      {
        label: 'Add Product',
        description: 'Add new product to catalog',
        icon: 'pi pi-plus',
        iconColor: 'text-green-600',
        action: () => navigateTo('/products')
      }
    )
  } else if (role === 'Super Admin') {
    actions.push(
      {
        label: 'System Overview',
        description: 'View comprehensive reports',
        icon: 'pi pi-chart-bar',
        iconColor: 'text-blue-600',
        action: () => navigateTo('/reports')
      },
      {
        label: 'User Management',
        description: 'Manage users and roles',
        icon: 'pi pi-users',
        iconColor: 'text-pink-600',
        action: () => navigateTo('/users')
      },
      {
        label: 'Financial Review',
        description: 'Review accounting records',
        icon: 'pi pi-calculator',
        iconColor: 'text-indigo-600',
        action: () => navigateTo('/accounting')
      }
    )
  }

  return actions
})

// Role-specific stats
const statsTitle = computed(() => {
  const role = currentUser.value?.role
  switch (role) {
    case 'Super Admin':
      return 'System Overview'
    case 'Manager':
      return 'Operations Summary'
    case 'Cashier':
      return 'My Performance'
    default:
      return 'Statistics'
  }
})

const roleStats = computed(() => {
  const role = currentUser.value?.role
  const stats = []

  if (role === 'Cashier') {
    stats.push(
      {
        label: 'Transactions Today',
        description: 'Sales processed',
        value: '47',
        icon: 'pi pi-shopping-cart',
        iconColor: 'text-blue-600',
        bgColor: 'bg-blue-100',
        valueColor: 'text-blue-600',
        change: '+12 from yesterday',
        changeColor: 'text-green-500'
      },
      {
        label: 'Total Sales',
        description: 'Revenue generated',
        value: '$3,240',
        icon: 'pi pi-dollar',
        iconColor: 'text-green-600',
        bgColor: 'bg-green-100',
        valueColor: 'text-green-600',
        change: '+8.5%',
        changeColor: 'text-green-500'
      }
    )
  } else if (role === 'Manager') {
    stats.push(
      {
        label: 'Daily Revenue',
        description: 'Today\'s total sales',
        value: '$12,847',
        icon: 'pi pi-chart-line',
        iconColor: 'text-blue-600',
        bgColor: 'bg-blue-100',
        valueColor: 'text-blue-600',
        change: '+23% vs yesterday',
        changeColor: 'text-green-500'
      },
      {
        label: 'Low Stock Items',
        description: 'Require attention',
        value: '23',
        icon: 'pi pi-exclamation-triangle',
        iconColor: 'text-red-600',
        bgColor: 'bg-red-100',
        valueColor: 'text-red-600',
        change: '5 critical',
        changeColor: 'text-red-500'
      },
      {
        label: 'Active Products',
        description: 'In catalog',
        value: '1,247',
        icon: 'pi pi-box',
        iconColor: 'text-green-600',
        bgColor: 'bg-green-100',
        valueColor: 'text-green-600'
      }
    )
  } else if (role === 'Super Admin') {
    stats.push(
      {
        label: 'Monthly Revenue',
        description: 'This month\'s total',
        value: '$387,420',
        icon: 'pi pi-chart-bar',
        iconColor: 'text-blue-600',
        bgColor: 'bg-blue-100',
        valueColor: 'text-blue-600',
        change: '+12.5% vs last month',
        changeColor: 'text-green-500'
      },
      {
        label: 'Active Users',
        description: 'System users',
        value: '12',
        icon: 'pi pi-users',
        iconColor: 'text-pink-600',
        bgColor: 'bg-pink-100',
        valueColor: 'text-pink-600'
      },
      {
        label: 'System Health',
        description: 'Overall status',
        value: '98.5%',
        icon: 'pi pi-check-circle',
        iconColor: 'text-green-600',
        bgColor: 'bg-green-100',
        valueColor: 'text-green-600',
        change: 'Excellent',
        changeColor: 'text-green-500'
      }
    )
  }

  return stats
})

// Role-specific notifications
const roleNotifications = computed(() => {
  const role = currentUser.value?.role
  const notifications = []

  if (role === 'Cashier') {
    // Cashiers get simple operational notifications
    if (Math.random() > 0.5) {
      notifications.push({
        id: 1,
        title: 'Shift Started',
        message: 'Your cashier shift has begun. Have a great day!',
        icon: 'pi pi-check-circle',
        iconColor: 'text-green-600',
        titleColor: 'text-green-800',
        textColor: 'text-green-700',
        bgColor: 'bg-green-50'
      })
    }
  } else if (role === 'Manager') {
    // Managers get operational alerts
    notifications.push({
      id: 1,
      title: 'Low Stock Alert',
      message: '23 products are running low on stock and need restocking.',
      icon: 'pi pi-exclamation-triangle',
      iconColor: 'text-orange-600',
      titleColor: 'text-orange-800',
      textColor: 'text-orange-700',
      bgColor: 'bg-orange-50',
      action: {
        label: 'View Inventory →',
        color: 'text-orange-600 hover:text-orange-700',
        handler: () => navigateTo('/inventory')
      }
    })
  } else if (role === 'Super Admin') {
    // Super Admins get system-wide notifications
    notifications.push({
      id: 1,
      title: 'System Update Available',
      message: 'A new version of Nelium POS is available with security improvements.',
      icon: 'pi pi-info-circle',
      iconColor: 'text-blue-600',
      titleColor: 'text-blue-800',
      textColor: 'text-blue-700',
      bgColor: 'bg-blue-50',
      action: {
        label: 'Learn More →',
        color: 'text-blue-600 hover:text-blue-700',
        handler: () => console.log('Update info')
      }
    })
  }

  return notifications
})

// Navigation and logout functions
const logout = async () => {
  try {
    // Clear auth data
    if (process.client) {
      localStorage.removeItem('user')
      localStorage.removeItem('auth_token')
    }
    
    // Redirect to login
    await navigateTo('/login')
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

const navigateToLanding = () => {
  navigateTo('/landing')
}

// Initialize dashboard
onMounted(() => {
  console.log('Dashboard loaded for role:', currentUser.value?.role)
})
</script>

<style scoped>
/* Custom animations and transitions */
.transform {
  transition: transform 0.2s ease-in-out;
}

.hover\:-translate-y-1:hover {
  transform: translateY(-0.25rem);
}

/* Smooth transitions for all interactive elements */
button, a {
  transition: all 0.2s ease-in-out;
}

/* Custom focus styles */
button:focus, a:focus {
  outline: 2px solid #3B82F6;
  outline-offset: 2px;
}
</style>
