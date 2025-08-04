<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center">
            <div class="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <span class="text-white font-bold text-xl">N</span>
            </div>
            <span class="ml-3 text-2xl font-bold text-gray-900">Nelium POS</span>
          </div>
          <div class="flex items-center space-x-4">
            <NuxtLink to="/landing" class="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              ← Back to Home
            </NuxtLink>
            <div class="h-4 w-px bg-gray-300"></div>
            <span class="text-sm text-gray-500">New to Nelium?</span>
            <NuxtLink to="/landing" class="text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium">
              Try Demo
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Login Form -->
    <div class="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div class="max-w-md w-full">
        <!-- Welcome Section -->
        <div class="text-center mb-8">
          <div class="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <i class="pi pi-sign-in text-3xl text-white"></i>
          </div>
          <h2 class="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h2>
          <p class="text-gray-600">
            Sign in to access your Nelium POS dashboard
          </p>
        </div>

        <!-- Login Form Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <!-- Error/Success Messages -->
          <div v-if="errorMessage" class="mb-4 p-4 rounded-lg bg-red-50 border border-red-200">
            <div class="flex items-center">
              <i class="pi pi-exclamation-triangle text-red-600 mr-2"></i>
              <span class="text-red-800 text-sm">{{ errorMessage }}</span>
            </div>
          </div>
          
          <div v-if="successMessage" class="mb-4 p-4 rounded-lg bg-green-50 border border-green-200">
            <div class="flex items-center">
              <i class="pi pi-check-circle text-green-600 mr-2"></i>
              <span class="text-green-800 text-sm">{{ successMessage }}</span>
            </div>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-6">
            <div>
              <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                v-model="loginForm.email"
                type="email"
                autocomplete="email"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500"
                placeholder="Enter your email address"
              />
            </div>
            
            <div>
              <label for="password" class="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                v-model="loginForm.password"
                type="password"
                autocomplete="current-password"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500"
                placeholder="Enter your password"
              />
            </div>

            <div class="flex items-center justify-between">
              <label class="flex items-center">
                <input
                  v-model="loginForm.remember"
                  type="checkbox"
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-colors"
                />
                <span class="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" class="text-sm text-blue-600 hover:text-blue-500 transition-colors font-medium">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              :disabled="isLoading"
              class="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
            >
              <i v-if="isLoading" class="pi pi-spin pi-spinner mr-2"></i>
              <i v-else class="pi pi-sign-in mr-2"></i>
              {{ isLoading ? 'Signing In...' : 'Sign In' }}
            </button>
          </form>

          <!-- Demo Credentials Section -->
          <div class="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div class="flex items-center mb-3">
              <i class="pi pi-info-circle text-blue-500 mr-2"></i>
              <h4 class="text-sm font-semibold text-gray-700">Demo Credentials</h4>
            </div>
            <div class="space-y-2 text-xs text-gray-600">
              <div class="flex justify-between items-center">
                <span class="font-medium">Super Admin:</span>
                <span class="font-mono bg-white px-2 py-1 rounded border">admin@nelium.com / password</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="font-medium">Manager:</span>
                <span class="font-mono bg-white px-2 py-1 rounded border">manager@nelium.com / password</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="font-medium">Cashier:</span>
                <span class="font-mono bg-white px-2 py-1 rounded border">cashier@nelium.com / password</span>
              </div>
            </div>
          </div>

          <!-- Quick Demo Access -->
          <div class="mt-6 pt-6 border-t border-gray-200">
            <p class="text-center text-sm text-gray-600 mb-4">Or try a quick demo</p>
            <div class="grid grid-cols-3 gap-2">
              <button
                @click="loginAsRole('Super Admin')"
                class="bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs font-medium py-2 px-3 rounded-lg transition-colors"
              >
                Admin Demo
              </button>
              <button
                @click="loginAsRole('Manager')"
                class="bg-green-100 hover:bg-green-200 text-green-700 text-xs font-medium py-2 px-3 rounded-lg transition-colors"
              >
                Manager Demo
              </button>
              <button
                @click="loginAsRole('Cashier')"
                class="bg-purple-100 hover:bg-purple-200 text-purple-700 text-xs font-medium py-2 px-3 rounded-lg transition-colors"
              >
                Cashier Demo
              </button>
            </div>
          </div>
        </div>

        <!-- Additional Links -->
        <div class="text-center mt-8">
          <p class="text-sm text-gray-500">
            Need help? 
            <a href="#" class="text-blue-600 hover:text-blue-500 transition-colors font-medium">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

definePageMeta({
  layout: 'auth'
})

// Reactive data
const loginForm = ref({
  email: '',
  password: '',
  remember: false
})

const isLoading = ref(false)

// Demo credentials for easy access
const demoCredentials = {
  'admin@nelium.com': { role: 'Super Admin', name: 'Admin User' },
  'manager@nelium.com': { role: 'Manager', name: 'Manager User' },
  'cashier@nelium.com': { role: 'Cashier', name: 'Cashier User' }
}

// Check if already logged in
onMounted(() => {
  if (process.client) {
    const token = localStorage.getItem('auth_token')
    const user = localStorage.getItem('user')
    
    if (token && user) {
      // User is already logged in, redirect to dashboard
      navigateTo('/dashboard')
    }
  }
})

// Error message state
const errorMessage = ref('')
const successMessage = ref('')

// Methods
const handleLogin = async () => {
  // Clear previous messages
  errorMessage.value = ''
  successMessage.value = ''
  
  if (!loginForm.value.email || !loginForm.value.password) {
    errorMessage.value = 'Please enter both email and password'
    return
  }

  isLoading.value = true

  try {
    // Check if it's a demo credential
    const demoUser = demoCredentials[loginForm.value.email.toLowerCase()]
    
    if (demoUser && loginForm.value.password === 'password') {
      // Demo login success
      const user = {
        id: Math.floor(Math.random() * 1000),
        name: demoUser.name,
        email: loginForm.value.email,
        role: demoUser.role
      }
      
      if (process.client) {
        localStorage.setItem('auth_token', 'demo-token-' + Date.now())
        localStorage.setItem('user', JSON.stringify(user))
        
        successMessage.value = `Welcome ${demoUser.name}! Redirecting to dashboard...`
        
        // Small delay to show success message then redirect
        setTimeout(() => {
          window.location.href = '/dashboard'
        }, 1000)
      }
    } else {
      // Invalid credentials
      errorMessage.value = 'Invalid credentials. Use: admin@nelium.com, manager@nelium.com, or cashier@nelium.com with password "password"'
    }
  } catch (error) {
    console.error('Login failed:', error)
    errorMessage.value = 'Login failed. Please try again.'
  } finally {
    isLoading.value = false
  }
}

const loginAsRole = async (role) => {
  try {
    // Mock login logic
    const mockUsers = {
      'Super Admin': { id: 1, name: 'Admin User', email: 'admin@nelium.com', role: 'Super Admin' },
      'Manager': { id: 2, name: 'Manager User', email: 'manager@nelium.com', role: 'Manager' },
      'Cashier': { id: 3, name: 'Cashier User', email: 'cashier@nelium.com', role: 'Cashier' }
    }
    
    const user = mockUsers[role]
    if (user && process.client) {
      localStorage.setItem('auth_token', 'demo-token-' + Date.now())
      localStorage.setItem('user', JSON.stringify(user))
      await navigateTo('/dashboard')
    }
  } catch (error) {
    console.error('Demo login failed:', error)
  }
}
</script>

<style scoped>
/* Custom focus styles */
input:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Smooth transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Button hover effects */
button:hover:not(:disabled) {
  transform: translateY(-1px);
}

button:active:not(:disabled) {
  transform: translateY(0);
}
</style>
