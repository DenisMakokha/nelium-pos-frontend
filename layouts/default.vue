<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Navigation Header -->
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center">
            <NuxtLink to="/dashboard" class="flex items-center space-x-2">
              <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-sm">N</span>
              </div>
              <span class="text-xl font-semibold text-gray-900">Nelium POS</span>
            </NuxtLink>
          </div>

          <!-- Navigation Menu -->
          <nav class="hidden md:flex space-x-8">
            <NuxtLink 
              to="/dashboard" 
              class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              active-class="text-blue-600 bg-blue-50"
            >
              Dashboard
            </NuxtLink>
            <NuxtLink 
              v-for="item in navigationItems" 
              :key="item.to"
              :to="item.to" 
              class="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              active-class="bg-gray-900 text-white"
            >
              <i :class="item.icon" class="mr-2"></i>
              {{ item.label }}
            </NuxtLink>
          </nav>

          <!-- User Menu -->
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-700">{{ authStore.user?.name }}</span>
            <Button 
              @click="logout" 
              size="small" 
              severity="secondary"
              icon="pi pi-sign-out"
              label="Logout"
            />
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <slot />
    </main>

    <!-- Toast Messages -->
    <Toast />
    <ConfirmDialog />
  </div>
</template>

<script setup lang="ts">
import { usePermissions } from '~/composables/usePermissions'
import { useAuthStore } from '~/stores/authStore'
import { useNuxtApp } from '#app'
import { computed, onMounted } from 'vue'
import { navigateTo } from '#app'

const authStore = useAuthStore()
const { $api } = useNuxtApp()

const { getNavigationItems, getUserDisplayInfo } = usePermissions()

// Get navigation items based on user permissions
const navigationItems = computed(() => getNavigationItems())

// Get user display info
const userInfo = computed(() => getUserDisplayInfo())

const logout = async () => {
  try {
    // Clear auth data
    if (process.client) {
      localStorage.removeItem('user')
      localStorage.removeItem('auth_token')
    }
    await authStore.logout()
    await navigateTo('/login')
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

// Initialize auth on layout mount
onMounted(() => {
  authStore.initializeAuth()
})
</script>
