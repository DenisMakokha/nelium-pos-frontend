<script setup>
// Check authentication and redirect appropriately
onMounted(() => {
  if (process.client) {
    const token = localStorage.getItem('auth_token')
    const user = localStorage.getItem('user')
    
    // Use setTimeout to ensure proper redirect
    setTimeout(() => {
      if (token && user) {
        // User is logged in, redirect to dashboard
        window.location.href = '/dashboard'
      } else {
        // User is not logged in, show landing page
        window.location.href = '/landing'
      }
    }, 1000)
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="text-center">
      <div class="w-16 h-16 bg-blue-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
        <i class="pi pi-spin pi-spinner text-white text-2xl"></i>
      </div>
      <h2 class="text-xl font-semibold text-gray-700">Loading Nelium POS Suite...</h2>
      <p class="text-gray-500 mt-2">Preparing your experience</p>
    </div>
  </div>
</template>
