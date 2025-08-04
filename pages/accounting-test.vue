<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Accounting Module Test</h1>
      
      <!-- Simple test content -->
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-semibold mb-4">Chart of Accounts</h2>
        <p class="text-gray-600 mb-4">Total Accounts: {{ chartOfAccounts.length }}</p>
        
        <div class="space-y-2">
          <div v-for="account in chartOfAccounts" :key="account.id" class="flex justify-between items-center p-3 bg-gray-50 rounded">
            <div>
              <span class="font-medium">{{ account.code }}</span> - {{ account.name }}
            </div>
            <div class="text-right">
              <span class="text-sm text-gray-500">{{ account.type }}</span>
              <div class="font-medium">${{ formatCurrency(account.balance) }}</div>
            </div>
          </div>
        </div>
        
        <button 
          @click="addTestAccount"
          class="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Test Account
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Simple reactive state
const chartOfAccounts = ref([])

// Initialize with test data
onMounted(() => {
  chartOfAccounts.value = [
    { id: 1, code: '1000', name: 'Cash', type: 'asset', balance: 5000 },
    { id: 2, code: '1200', name: 'Accounts Receivable', type: 'asset', balance: 2500 },
    { id: 3, code: '2000', name: 'Accounts Payable', type: 'liability', balance: 1500 },
    { id: 4, code: '3000', name: 'Owner\'s Equity', type: 'equity', balance: 6000 }
  ]
})

// Simple functions
const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '0.00'
  return parseFloat(amount).toFixed(2)
}

const addTestAccount = () => {
  const newAccount = {
    id: Date.now(),
    code: '5000',
    name: 'Test Account',
    type: 'expense',
    balance: 100
  }
  chartOfAccounts.value.push(newAccount)
}
</script>

<style scoped>
/* Minimal styles */
</style>
