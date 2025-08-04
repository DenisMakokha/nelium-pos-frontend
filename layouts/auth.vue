<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Logo -->
      <div class="text-center">
        <div class="mx-auto w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
          <span class="text-white font-bold text-2xl">N</span>
        </div>
        <h2 class="text-3xl font-extrabold text-gray-900">Nelium POS Suite</h2>
        <p class="mt-2 text-sm text-gray-600">Modern Point of Sale System</p>
      </div>

      <!-- Content -->
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
// Auth layout - no navigation, just centered content
</script>
