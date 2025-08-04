<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
    <!-- Enhanced Header Section -->
    <div class="bg-white/80 backdrop-blur-sm shadow-lg border-b border-gray-200/50">
      <div class="max-w-7xl mx-auto px-6 py-8">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <div class="relative">
              <div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div class="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <div>
              <h1 class="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Nelium POS Suite
              </h1>
              <p class="text-lg text-gray-600 mt-1 font-medium">Accounting Module - Financial Management & Reporting</p>
              <div class="flex items-center mt-2 space-x-4">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3"/>
                  </svg>
                  System Online
                </span>
                <span class="text-sm text-gray-500">Last updated: {{ new Date().toLocaleString() }}</span>
              </div>
            </div>
          </div>
          <div class="hidden md:flex items-center space-x-4">
            <div class="text-right">
              <div class="text-sm text-gray-500">Quick Stats</div>
              <div class="text-2xl font-bold text-gray-900">{{ chartOfAccounts.length }}</div>
              <div class="text-xs text-gray-500">Active Accounts</div>
            </div>
            <div class="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-6 py-8">
      <!-- Enhanced Navigation Tabs -->
      <div class="mb-8">
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
          <nav class="flex space-x-2">
            <button
              @click="activeTab = 'accounts'"
              :class="[
                'flex items-center px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200',
                activeTab === 'accounts'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105 shadow-blue-500/25'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-md hover:scale-102'
              ]"
            >
              <div class="flex items-center space-x-3">
                <div :class="[
                  'w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300',
                  activeTab === 'accounts' ? 'bg-white/20' : 'bg-gray-100'
                ]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                  </svg>
                </div>
                <div class="text-left">
                  <div class="font-semibold">Chart of Accounts</div>
                  <div :class="[
                    'text-xs',
                    activeTab === 'accounts' ? 'text-white/80' : 'text-gray-500'
                  ]">Manage accounts</div>
                </div>
              </div>
            </button>
            <button
              @click="activeTab = 'journal'"
              :class="[
                'flex items-center px-8 py-4 rounded-xl font-semibold text-sm transition-all duration-300 transform',
                activeTab === 'journal'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg scale-105 shadow-emerald-500/25'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-md hover:scale-102'
              ]"
            >
              <div class="flex items-center space-x-3">
                <div :class="[
                  'w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300',
                  activeTab === 'journal' ? 'bg-white/20' : 'bg-gray-100'
                ]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </div>
                <div class="text-left">
                  <div class="font-semibold">Journal Entries</div>
                  <div :class="[
                    'text-xs',
                    activeTab === 'journal' ? 'text-white/80' : 'text-gray-500'
                  ]">Record transactions</div>
                </div>
              </div>
            </button>
            <button
              @click="activeTab = 'reports'"
              :class="[
                'flex items-center px-8 py-4 rounded-xl font-semibold text-sm transition-all duration-300 transform',
                activeTab === 'reports'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105 shadow-purple-500/25'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-md hover:scale-102'
              ]"
            >
              <div class="flex items-center space-x-3">
                <div :class="[
                  'w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300',
                  activeTab === 'reports' ? 'bg-white/20' : 'bg-gray-100'
                ]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                </div>
                <div class="text-left">
                  <div class="font-semibold">Financial Reports</div>
                  <div :class="[
                    'text-xs',
                    activeTab === 'reports' ? 'text-white/80' : 'text-gray-500'
                  ]">Generate insights</div>
                </div>
              </div>
            </button>
          </nav>
        </div>
      </div>

      <!-- Chart of Accounts Tab -->
      <div v-if="activeTab === 'accounts'" class="space-y-8">
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Total Assets</p>
                <p class="text-2xl font-bold text-gray-900">${{ formatCurrency(totalAssets) }}</p>
              </div>
            </div>
          </div>
          
          <div class="group relative bg-gradient-to-br from-white to-red-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-red-100/50">
            <div class="absolute inset-0 bg-gradient-to-br from-red-500/5 to-rose-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="relative p-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Liabilities</p>
                    <p class="text-3xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">${{ formatCurrency(totalLiabilities) }}</p>
                    <div class="flex items-center mt-1">
                      <svg class="w-4 h-4 text-red-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6 6"></path>
                      </svg>
                      <span class="text-xs text-red-600 font-medium">-1.2% from last month</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="group relative bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100/50">
            <div class="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="relative p-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Equity</p>
                    <p class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">${{ formatCurrency(totalEquity) }}</p>
                    <div class="flex items-center mt-1">
                      <svg class="w-4 h-4 text-blue-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                      </svg>
                      <span class="text-xs text-blue-600 font-medium">+0.5% from last month</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="group relative bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-purple-100/50">
            <div class="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="relative p-6">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                    </svg>
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Accounts</p>
                    <p class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{{ chartOfAccounts.length }}</p>
                    <div class="flex items-center mt-1">
                      <svg class="w-4 h-4 text-purple-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                      </svg>
                      <span class="text-xs text-purple-600 font-medium">{{ chartOfAccounts.length > 5 ? 'Well organized' : 'Add more accounts' }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Header with Actions -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 class="text-2xl font-bold text-gray-900">Chart of Accounts</h2>
              <p class="text-gray-600 mt-1">Manage your company's financial accounts and track balances</p>
            </div>
            <div class="mt-4 sm:mt-0 flex space-x-3">
              <button
                @click="showAddAccountModal = true"
                class="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
              >
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                Add Account
              </button>
              <button class="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                Export
              </button>
            </div>
          </div>
        </div>

        <!-- Enhanced Accounts Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-medium text-gray-900">Account Listing</h3>
              <div class="flex items-center space-x-4">
                <div class="relative">
                  <input
                    type="text"
                    placeholder="Search accounts..."
                    class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Account Code</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Account Name</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Balance</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="account in chartOfAccounts" :key="account.id" class="hover:bg-gray-50 transition-colors duration-150">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-mono font-medium text-gray-900">{{ account.code }}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">{{ account.name }}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span :class="getAccountTypeClass(account.type)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                      {{ formatAccountType(account.type) }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium" :class="account.balance >= 0 ? 'text-green-600' : 'text-red-600'">
                      ${{ formatCurrency(Math.abs(account.balance)) }}
                      <span v-if="account.balance < 0" class="text-red-500 ml-1">(CR)</span>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <svg class="w-1.5 h-1.5 mr-1.5" fill="currentColor" viewBox="0 0 8 8">
                        <circle cx="4" cy="4" r="3"/>
                      </svg>
                      Active
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div class="flex items-center justify-end space-x-2">
                      <button 
                        @click="editAccount(account)" 
                        class="inline-flex items-center p-2 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition-colors duration-150"
                        title="Edit Account"
                      >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                        </svg>
                      </button>
                      <button 
                        @click="deleteAccount(account.id)" 
                        class="inline-flex items-center p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition-colors duration-150"
                        title="Delete Account"
                      >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div v-if="chartOfAccounts.length === 0" class="text-center py-12">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
            <h3 class="mt-2 text-sm font-medium text-gray-900">No accounts found</h3>
            <p class="mt-1 text-sm text-gray-500">Get started by creating your first account.</p>
            <div class="mt-6">
              <button
                @click="showAddAccountModal = true"
                class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                Add Account
              </button>
            </div>
          </div>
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
            New Journal Entry
          </button>
        </div>

        <!-- Journal Entries Table -->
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
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ entry.reference }}</td>
                <td class="px-6 py-4 text-sm text-gray-900">{{ entry.description }}</td>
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
            <h3 class="text-lg font-medium text-gray-900 mb-4">Trial Balance</h3>
            <p class="text-gray-600 mb-4">View all account balances to ensure debits equal credits</p>
            <button
              @click="generateTrialBalance"
              class="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Generate Report
            </button>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Profit & Loss</h3>
            <p class="text-gray-600 mb-4">View revenue and expenses for the selected period</p>
            <button
              @click="generateProfitLoss"
              class="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              Generate Report
            </button>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Balance Sheet</h3>
            <p class="text-gray-600 mb-4">View assets, liabilities, and equity at a point in time</p>
            <button
              @click="generateBalanceSheet"
              class="w-full bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
            >
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Account Modal -->
    <div v-if="showAddAccountModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            {{ editingAccount ? 'Edit Account' : 'Add New Account' }}
          </h3>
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
                class="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {{ editingAccount ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Journal Entry Modal -->
    <div v-if="showJournalEntryModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-10 mx-auto p-5 border w-4/5 max-w-4xl shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">New Journal Entry</h3>
          <form @submit.prevent="saveJournalEntry">
            <div class="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  v-model="journalForm.date"
                  type="date"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Reference</label>
                <input
                  v-model="journalForm.reference"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                v-model="journalForm.description"
                required
                rows="2"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            
            <!-- Journal Lines -->
            <div class="mb-4">
              <div class="flex justify-between items-center mb-2">
                <label class="block text-sm font-medium text-gray-700">Journal Lines</label>
                <button
                  type="button"
                  @click="addJournalLine"
                  class="text-blue-600 hover:text-blue-800 text-sm"
                >
                  + Add Line
                </button>
              </div>
              <div class="space-y-2">
                <div v-for="(line, index) in journalForm.lines" :key="index" class="grid grid-cols-12 gap-2 items-center">
                  <div class="col-span-5">
                    <select
                      v-model="line.accountId"
                      required
                      class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">Select Account</option>
                      <option v-for="account in chartOfAccounts" :key="account.id" :value="account.id">
                        {{ account.code }} - {{ account.name }}
                      </option>
                    </select>
                  </div>
                  <div class="col-span-3">
                    <input
                      v-model.number="line.debit"
                      type="number"
                      step="0.01"
                      placeholder="Debit"
                      class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div class="col-span-3">
                    <input
                      v-model.number="line.credit"
                      type="number"
                      step="0.01"
                      placeholder="Credit"
                      class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div class="col-span-1">
                    <button
                      type="button"
                      @click="removeJournalLine(index)"
                      class="text-red-600 hover:text-red-800 text-sm"
                      :disabled="journalForm.lines.length <= 2"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
              <div class="mt-2 text-sm">
                <span class="mr-4">Total Debits: ${{ totalDebits.toFixed(2) }}</span>
                <span class="mr-4">Total Credits: ${{ totalCredits.toFixed(2) }}</span>
                <span :class="isBalanced ? 'text-green-600' : 'text-red-600'">
                  {{ isBalanced ? '✓ Balanced' : '⚠ Not Balanced' }}
                </span>
              </div>
            </div>
            
            <div class="flex justify-end space-x-3">
              <button
                type="button"
                @click="closeJournalModal"
                class="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="!isBalanced"
                class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              >
                Save Entry
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Report Modal -->
    <div v-if="showReportModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-10 mx-auto p-5 border w-4/5 max-w-6xl shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-medium text-gray-900">{{ currentReport.title }}</h3>
            <div class="space-x-2">
              <button
                @click="exportToPDF"
                class="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
              >
                Export PDF
              </button>
              <button
                @click="exportToCSV"
                class="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
              >
                Export CSV
              </button>
              <button
                @click="printReport"
                class="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                Print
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

const journalForm = ref({
  date: new Date().toISOString().split('T')[0],
  reference: '',
  description: '',
  lines: [
    { accountId: '', debit: 0, credit: 0 },
    { accountId: '', debit: 0, credit: 0 }
  ]
})

// Computed properties
const totalDebits = computed(() => {
  return journalForm.value.lines.reduce((sum, line) => sum + (parseFloat(line.debit) || 0), 0)
})

const totalCredits = computed(() => {
  return journalForm.value.lines.reduce((sum, line) => sum + (parseFloat(line.credit) || 0), 0)
})

const isBalanced = computed(() => {
  return Math.abs(totalDebits.value - totalCredits.value) < 0.01
})

// Financial summary computed properties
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
      { id: 1, code: '1000', name: 'Cash', type: 'asset', balance: 0 },
      { id: 2, code: '1200', name: 'Accounts Receivable', type: 'asset', balance: 0 },
      { id: 3, code: '1500', name: 'Inventory', type: 'asset', balance: 0 },
      { id: 4, code: '2000', name: 'Accounts Payable', type: 'liability', balance: 0 },
      { id: 5, code: '3000', name: 'Owner\'s Equity', type: 'equity', balance: 0 },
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
const saveJournalEntry = () => {
  if (!isBalanced.value) {
    alert('Journal entry must be balanced (debits = credits)')
    return
  }
  
  const newEntry = {
    id: Date.now(),
    date: journalForm.value.date,
    reference: journalForm.value.reference || `JE-${Date.now()}`,
    description: journalForm.value.description,
    amount: totalDebits.value,
    lines: journalForm.value.lines.filter(line => line.accountId && (line.debit > 0 || line.credit > 0))
  }
  
  // Update account balances
  newEntry.lines.forEach(line => {
    const account = chartOfAccounts.value.find(acc => acc.id == line.accountId)
    if (account) {
      if (['asset', 'expense'].includes(account.type)) {
        account.balance += (line.debit - line.credit)
      } else {
        account.balance += (line.credit - line.debit)
      }
    }
  })
  
  journalEntries.value.unshift(newEntry)
  saveAccountingData()
  closeJournalModal()
  alert('Journal entry saved successfully!')
}

const deleteJournalEntry = (entryId) => {
  if (confirm('Are you sure you want to delete this journal entry?')) {
    journalEntries.value = journalEntries.value.filter(entry => entry.id !== entryId)
    saveAccountingData()
    alert('Journal entry deleted successfully!')
  }
}

const viewJournalEntry = (entry) => {
  alert(`Journal Entry Details:\n\nDate: ${entry.date}\nReference: ${entry.reference}\nDescription: ${entry.description}\nAmount: $${entry.amount.toFixed(2)}`)
}

const closeJournalModal = () => {
  showJournalEntryModal.value = false
  journalForm.value = {
    date: new Date().toISOString().split('T')[0],
    reference: '',
    description: '',
    lines: [
      { accountId: '', debit: 0, credit: 0 },
      { accountId: '', debit: 0, credit: 0 }
    ]
  }
}

const addJournalLine = () => {
  journalForm.value.lines.push({ accountId: '', debit: 0, credit: 0 })
}

const removeJournalLine = (index) => {
  if (journalForm.value.lines.length > 2) {
    journalForm.value.lines.splice(index, 1)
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
    <div class="mt-4 ${Math.abs(totalDebits - totalCredits) < 0.01 ? 'text-green-600' : 'text-red-600'}">
      ${Math.abs(totalDebits - totalCredits) < 0.01 ? '✓ Trial Balance is balanced' : '⚠ Trial Balance is NOT balanced'}
    </div>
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
  const revenueAccounts = chartOfAccounts.value.filter(acc => acc.type === 'revenue')
  const expenseAccounts = chartOfAccounts.value.filter(acc => acc.type === 'expense')
  
  const totalRevenue = revenueAccounts.reduce((sum, acc) => sum + acc.balance, 0)
  const totalExpenses = expenseAccounts.reduce((sum, acc) => sum + acc.balance, 0)
  const netIncome = totalRevenue - totalExpenses
  
  let content = `
    <div class="report-header">
      <h2>Profit & Loss Statement</h2>
      <p>For the period ending ${new Date().toLocaleDateString()}</p>
    </div>
    
    <div class="mb-6">
      <h3 class="text-lg font-semibold mb-2">REVENUE</h3>
      <table class="report-table">
        <tbody>
  `
  
  revenueAccounts.forEach(account => {
    content += `
      <tr>
        <td>${account.name}</td>
        <td class="text-right">${formatCurrency(account.balance)}</td>
      </tr>
    `
  })
  
  content += `
        <tr class="font-bold border-t">
          <td>Total Revenue</td>
          <td class="text-right">${formatCurrency(totalRevenue)}</td>
        </tr>
        </tbody>
      </table>
    </div>
    
    <div class="mb-6">
      <h3 class="text-lg font-semibold mb-2">EXPENSES</h3>
      <table class="report-table">
        <tbody>
  `
  
  expenseAccounts.forEach(account => {
    content += `
      <tr>
        <td>${account.name}</td>
        <td class="text-right">${formatCurrency(account.balance)}</td>
      </tr>
    `
  })
  
  content += `
        <tr class="font-bold border-t">
          <td>Total Expenses</td>
          <td class="text-right">${formatCurrency(totalExpenses)}</td>
        </tr>
        </tbody>
      </table>
    </div>
    
    <div class="border-t-2 border-black pt-2">
      <div class="flex justify-between font-bold text-lg ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}">
        <span>NET INCOME</span>
        <span>${formatCurrency(netIncome)}</span>
      </div>
    </div>
  `
  
  currentReport.value = {
    title: 'Profit & Loss Statement',
    content: content,
    type: 'profit_loss',
    data: { revenueAccounts, expenseAccounts, totalRevenue, totalExpenses, netIncome }
  }
  
  showReportModal.value = true
}

const generateBalanceSheet = () => {
  const assetAccounts = chartOfAccounts.value.filter(acc => acc.type === 'asset')
  const liabilityAccounts = chartOfAccounts.value.filter(acc => acc.type === 'liability')
  const equityAccounts = chartOfAccounts.value.filter(acc => acc.type === 'equity')
  
  const totalAssets = assetAccounts.reduce((sum, acc) => sum + acc.balance, 0)
  const totalLiabilities = liabilityAccounts.reduce((sum, acc) => sum + acc.balance, 0)
  const totalEquity = equityAccounts.reduce((sum, acc) => sum + acc.balance, 0)
  
  let content = `
    <div class="report-header">
      <h2>Balance Sheet</h2>
      <p>As of ${new Date().toLocaleDateString()}</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h3 class="text-lg font-semibold mb-2">ASSETS</h3>
        <table class="report-table">
          <tbody>
  `
  
  assetAccounts.forEach(account => {
    content += `
      <tr>
        <td>${account.name}</td>
        <td class="text-right">${formatCurrency(account.balance)}</td>
      </tr>
    `
  })
  
  content += `
          <tr class="font-bold border-t">
            <td>Total Assets</td>
            <td class="text-right">${formatCurrency(totalAssets)}</td>
          </tr>
          </tbody>
        </table>
      </div>
      
      <div>
        <h3 class="text-lg font-semibold mb-2">LIABILITIES</h3>
        <table class="report-table">
          <tbody>
  `
  
  liabilityAccounts.forEach(account => {
    content += `
      <tr>
        <td>${account.name}</td>
        <td class="text-right">${formatCurrency(account.balance)}</td>
      </tr>
    `
  })
  
  content += `
          <tr class="font-bold border-t">
            <td>Total Liabilities</td>
            <td class="text-right">${formatCurrency(totalLiabilities)}</td>
          </tr>
          </tbody>
        </table>
        
        <h3 class="text-lg font-semibold mb-2 mt-6">EQUITY</h3>
        <table class="report-table">
          <tbody>
  `
  
  equityAccounts.forEach(account => {
    content += `
      <tr>
        <td>${account.name}</td>
        <td class="text-right">${formatCurrency(account.balance)}</td>
      </tr>
    `
  })
  
  content += `
          <tr class="font-bold border-t">
            <td>Total Equity</td>
            <td class="text-right">${formatCurrency(totalEquity)}</td>
          </tr>
          <tr class="font-bold border-t-2 border-black">
            <td>Total Liabilities + Equity</td>
            <td class="text-right">${formatCurrency(totalLiabilities + totalEquity)}</td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <div class="mt-6 text-center ${Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 0.01 ? 'text-green-600' : 'text-red-600'}">
      ${Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 0.01 ? '✓ Balance Sheet is balanced' : '⚠ Balance Sheet is NOT balanced'}
    </div>
  `
  
  currentReport.value = {
    title: 'Balance Sheet',
    content: content,
    type: 'balance_sheet',
    data: { assetAccounts, liabilityAccounts, equityAccounts, totalAssets, totalLiabilities, totalEquity }
  }
  
  showReportModal.value = true
}

// Export functions
const exportToPDF = () => {
  try {
    window.print()
  } catch (error) {
    alert('PDF export requires a PDF library. Using print instead.')
    window.print()
  }
}

const exportToCSV = () => {
  try {
    let csvContent = ''
    
    if (currentReport.value.type === 'trial_balance') {
      csvContent = 'Account,Debit,Credit\n'
      currentReport.value.data.accounts.forEach(account => {
        csvContent += `"${account.code} - ${account.name}","${account.debitBalance || 0}","${account.creditBalance || 0}"\n`
      })
      csvContent += `"TOTALS","${currentReport.value.data.totalDebits}","${currentReport.value.data.totalCredits}"\n`
    }
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentReport.value.title.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
    
    alert('Report exported to CSV successfully!')
  } catch (error) {
    alert('Error exporting to CSV: ' + error.message)
  }
}

const printReport = () => {
  const printWindow = window.open('', '_blank')
  printWindow.document.write(`
    <html>
      <head>
        <title>${currentReport.value.title}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .report-header { text-align: center; margin-bottom: 20px; }
          .report-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          .report-table th, .report-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          .report-table th { background-color: #f2f2f2; }
          .text-right { text-align: right; }
          .font-bold { font-weight: bold; }
          .border-t { border-top: 1px solid #000; }
          .border-t-2 { border-top: 2px solid #000; }
        </style>
      </head>
      <body>
        ${currentReport.value.content}
      </body>
    </html>
  `)
  printWindow.document.close()
  printWindow.print()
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

@media print {
  .fixed {
    position: static !important;
  }
  
  button {
    display: none !important;
  }
}
</style>
