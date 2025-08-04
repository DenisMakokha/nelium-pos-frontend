<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Accounting Module</h1>
        <p class="text-gray-600 mt-2">Manage your chart of accounts, journal entries, and financial reports</p>
      </div>

      <!-- Navigation Tabs -->
      <div class="mb-6">
        <nav class="flex space-x-8">
          <button
            @click="activeTab = 'accounts'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeTab === 'accounts'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Chart of Accounts
          </button>
          <button
            @click="activeTab = 'journal'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeTab === 'journal'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Journal Entries
          </button>
          <button
            @click="activeTab = 'reports'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeTab === 'reports'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Reports
          </button>
        </nav>
      </div>

      <!-- Chart of Accounts Tab -->
      <div v-if="activeTab === 'accounts'" class="space-y-6">
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="bg-white rounded-lg shadow p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <span class="text-green-600 font-bold">$</span>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Total Assets</p>
                <p class="text-2xl font-bold text-gray-900">${{ formatCurrency(totalAssets) }}</p>
              </div>
            </div>
          </div>
          
          <div class="bg-white rounded-lg shadow p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <span class="text-red-600 font-bold">L</span>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Total Liabilities</p>
                <p class="text-2xl font-bold text-gray-900">${{ formatCurrency(totalLiabilities) }}</p>
              </div>
            </div>
          </div>
          
          <div class="bg-white rounded-lg shadow p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span class="text-blue-600 font-bold">E</span>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Total Equity</p>
                <p class="text-2xl font-bold text-gray-900">${{ formatCurrency(totalEquity) }}</p>
              </div>
            </div>
          </div>
          
          <div class="bg-white rounded-lg shadow p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span class="text-purple-600 font-bold">#</span>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Total Accounts</p>
                <p class="text-2xl font-bold text-gray-900">{{ chartOfAccounts.length }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Add Account Button -->
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-semibold text-gray-900">Chart of Accounts</h2>
          <button
            @click="showAddAccountModal = true"
            class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Add Account
          </button>
        </div>

        <!-- Accounts Table -->
        <div class="bg-white shadow rounded-lg overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="account in chartOfAccounts" :key="account.id">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ account.code }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ account.name }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="getAccountTypeClass(account.type)" class="px-2 py-1 text-xs font-medium rounded-full">
                    {{ formatAccountType(account.type) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${{ formatCurrency(account.balance) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button @click="editAccount(account)" class="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                  <button @click="deleteAccount(account.id)" class="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Journal Entries Tab -->
      <div v-if="activeTab === 'journal'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-semibold text-gray-900">Journal Entries</h2>
          <button
            @click="showJournalEntryModal = true"
            class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            New Entry
          </button>
        </div>

        <div class="bg-white shadow rounded-lg overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reference</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="entry in journalEntries" :key="entry.id">
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ formatDate(entry.date) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ entry.reference }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ entry.description }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${{ formatCurrency(entry.amount) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button @click="viewJournalEntry(entry)" class="text-blue-600 hover:text-blue-900 mr-3">View</button>
                  <button @click="deleteJournalEntry(entry.id)" class="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Reports Tab -->
      <div v-if="activeTab === 'reports'" class="space-y-6">
        <h2 class="text-xl font-semibold text-gray-900">Financial Reports</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Trial Balance</h3>
            <p class="text-gray-600 mb-4">View all account balances to ensure books are balanced</p>
            <button
              @click="generateTrialBalance"
              class="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Generate Report
            </button>
          </div>
          
          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Profit & Loss</h3>
            <p class="text-gray-600 mb-4">Review revenue and expenses for the period</p>
            <button
              @click="generateProfitLoss"
              class="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Generate Report
            </button>
          </div>
          
          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Balance Sheet</h3>
            <p class="text-gray-600 mb-4">View assets, liabilities, and equity at a point in time</p>
            <button
              @click="generateBalanceSheet"
              class="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Generate Report
            </button>
          </div>
        </div>
      </div>

      <!-- Add Account Modal -->
      <div v-if="showAddAccountModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
          <div class="mt-3">
            <h3 class="text-lg font-medium text-gray-900 mb-4">{{ editingAccount ? 'Edit Account' : 'Add New Account' }}</h3>
            <form @submit.prevent="saveAccount">
              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Account Code</label>
                <input
                  v-model="accountForm.code"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  v-model="accountForm.name"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  v-model="accountForm.type"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Type</option>
                  <option value="asset">Asset</option>
                  <option value="liability">Liability</option>
                  <option value="equity">Equity</option>
                  <option value="revenue">Revenue</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  v-model.number="accountForm.balance"
                  type="number"
                  step="0.01"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div class="flex justify-end space-x-3">
                <button
                  type="button"
                  @click="closeAccountModal"
                  class="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Report Modal -->
      <div v-if="showReportModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div class="relative top-10 mx-auto p-5 border w-4/5 max-w-6xl shadow-lg rounded-md bg-white">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-medium text-gray-900">{{ currentReport.title }}</h3>
            <div class="flex space-x-2">
              <button
                @click="printReport"
                class="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                Print
              </button>
              <button
                @click="exportToCSV"
                class="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
              >
                Export CSV
              </button>
              <button
                @click="showReportModal = false"
                class="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          </div>
          <div id="report-content" class="bg-white p-6 border rounded" v-html="currentReport.content"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Reactive state
const activeTab = ref('accounts')
const chartOfAccounts = ref([])
const journalEntries = ref([])
const showAddAccountModal = ref(false)
const showJournalEntryModal = ref(false)
const showReportModal = ref(false)
const editingAccount = ref(null)
const currentReport = ref({})

// Form data
const accountForm = ref({
  code: '',
  name: '',
  type: '',
  balance: 0
})

// Computed properties
const totalAssets = computed(() => {
  return chartOfAccounts.value.filter(a => a.type === 'asset').reduce((sum, a) => sum + a.balance, 0)
})

const totalLiabilities = computed(() => {
  return chartOfAccounts.value.filter(a => a.type === 'liability').reduce((sum, a) => sum + a.balance, 0)
})

const totalEquity = computed(() => {
  return chartOfAccounts.value.filter(a => a.type === 'equity').reduce((sum, a) => sum + a.balance, 0)
})

// Initialize data on mount
onMounted(() => {
  loadAccountingData()
  initializeDefaultAccounts()
})

// Data persistence functions
const loadAccountingData = () => {
  const savedAccounts = localStorage.getItem('nelium_chart_of_accounts')
  const savedEntries = localStorage.getItem('nelium_journal_entries')
  
  if (savedAccounts) {
    chartOfAccounts.value = JSON.parse(savedAccounts)
  }
  
  if (savedEntries) {
    journalEntries.value = JSON.parse(savedEntries)
  }
}

const saveAccountingData = () => {
  localStorage.setItem('nelium_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
  localStorage.setItem('nelium_journal_entries', JSON.stringify(journalEntries.value))
}

const initializeDefaultAccounts = () => {
  if (chartOfAccounts.value.length === 0) {
    chartOfAccounts.value = [
      { id: 1, code: '1000', name: 'Cash', type: 'asset', balance: 5000 },
      { id: 2, code: '1200', name: 'Accounts Receivable', type: 'asset', balance: 2500 },
      { id: 3, code: '1500', name: 'Inventory', type: 'asset', balance: 3000 },
      { id: 4, code: '2000', name: 'Accounts Payable', type: 'liability', balance: 1500 },
      { id: 5, code: '3000', name: 'Owner\'s Equity', type: 'equity', balance: 9000 },
      { id: 6, code: '4000', name: 'Sales Revenue', type: 'revenue', balance: 0 },
      { id: 7, code: '5000', name: 'Cost of Goods Sold', type: 'expense', balance: 0 },
      { id: 8, code: '6000', name: 'Operating Expenses', type: 'expense', balance: 0 }
    ]
    saveAccountingData()
  }
}

// Account management functions
const saveAccount = () => {
  if (editingAccount.value) {
    // Update existing account
    const index = chartOfAccounts.value.findIndex(acc => acc.id === editingAccount.value.id)
    if (index !== -1) {
      chartOfAccounts.value[index] = {
        ...editingAccount.value,
        ...accountForm.value
      }
    }
  } else {
    // Add new account
    const newAccount = {
      id: Date.now(),
      ...accountForm.value
    }
    chartOfAccounts.value.push(newAccount)
  }
  
  saveAccountingData()
  closeAccountModal()
  alert('Account saved successfully!')
}

const editAccount = (account) => {
  editingAccount.value = account
  accountForm.value = { ...account }
  showAddAccountModal.value = true
}

const deleteAccount = (accountId) => {
  if (confirm('Are you sure you want to delete this account?')) {
    chartOfAccounts.value = chartOfAccounts.value.filter(acc => acc.id !== accountId)
    saveAccountingData()
    alert('Account deleted successfully!')
  }
}

const closeAccountModal = () => {
  showAddAccountModal.value = false
  editingAccount.value = null
  accountForm.value = {
    code: '',
    name: '',
    type: '',
    balance: 0
  }
}

// Journal entry functions
const viewJournalEntry = (entry) => {
  alert(`Journal Entry Details:\n\nDate: ${entry.date}\nReference: ${entry.reference}\nDescription: ${entry.description}\nAmount: $${entry.amount.toFixed(2)}`)
}

const deleteJournalEntry = (entryId) => {
  if (confirm('Are you sure you want to delete this journal entry?')) {
    journalEntries.value = journalEntries.value.filter(entry => entry.id !== entryId)
    saveAccountingData()
    alert('Journal entry deleted successfully!')
  }
}

// Report generation functions
const generateTrialBalance = () => {
  const accounts = chartOfAccounts.value.map(account => ({
    ...account,
    debitBalance: ['asset', 'expense'].includes(account.type) && account.balance > 0 ? account.balance : 0,
    creditBalance: ['liability', 'equity', 'revenue'].includes(account.type) && account.balance > 0 ? account.balance : 0
  }))
  
  const totalDebits = accounts.reduce((sum, acc) => sum + acc.debitBalance, 0)
  const totalCredits = accounts.reduce((sum, acc) => sum + acc.creditBalance, 0)
  
  let content = `
    <div class="report-header">
      <h2>Trial Balance</h2>
      <p>As of ${new Date().toLocaleDateString()}</p>
    </div>
    <table class="report-table">
      <thead>
        <tr>
          <th>Account</th>
          <th>Debit</th>
          <th>Credit</th>
        </tr>
      </thead>
      <tbody>
  `
  
  accounts.forEach(account => {
    content += `
      <tr>
        <td>${account.code} - ${account.name}</td>
        <td class="text-right">${account.debitBalance > 0 ? formatCurrency(account.debitBalance) : ''}</td>
        <td class="text-right">${account.creditBalance > 0 ? formatCurrency(account.creditBalance) : ''}</td>
      </tr>
    `
  })
  
  content += `
      </tbody>
      <tfoot>
        <tr class="font-bold">
          <td>TOTALS</td>
          <td class="text-right">${formatCurrency(totalDebits)}</td>
          <td class="text-right">${formatCurrency(totalCredits)}</td>
        </tr>
      </tfoot>
    </table>
  `
  
  currentReport.value = {
    title: 'Trial Balance',
    content: content,
    type: 'trial_balance',
    data: { accounts, totalDebits, totalCredits }
  }
  
  showReportModal.value = true
}

const generateProfitLoss = () => {
  alert('Profit & Loss report generation - Feature coming soon!')
}

const generateBalanceSheet = () => {
  alert('Balance Sheet report generation - Feature coming soon!')
}

// Export functions
const exportToCSV = () => {
  alert('CSV export - Feature coming soon!')
}

const printReport = () => {
  window.print()
}

// Utility functions
const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '0.00'
  return parseFloat(amount).toFixed(2)
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString()
}

const formatAccountType = (type) => {
  return type.charAt(0).toUpperCase() + type.slice(1)
}

const getAccountTypeClass = (type) => {
  const classes = {
    asset: 'bg-green-100 text-green-800',
    liability: 'bg-red-100 text-red-800',
    equity: 'bg-blue-100 text-blue-800',
    revenue: 'bg-purple-100 text-purple-800',
    expense: 'bg-orange-100 text-orange-800'
  }
  return classes[type] || 'bg-gray-100 text-gray-800'
}
</script>

<style scoped>
.report-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1rem;
}

.report-table th,
.report-table td {
  border: 1px solid #e5e7eb;
  padding: 0.5rem;
  text-align: left;
}

.report-table th {
  background-color: #f9fafb;
  font-weight: 600;
}

.report-header {
  text-align: center;
  margin-bottom: 2rem;
}

.report-header h2 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}
</style>
