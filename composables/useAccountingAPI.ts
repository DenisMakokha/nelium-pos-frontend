import { ref, computed } from 'vue'

// Types
interface Account {
  id?: number
  code: string
  name: string
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense'
  subtype: string
  opening_balance: number
  current_balance?: number
  is_active: boolean
}

interface JournalEntryLine {
  account_id: number | string
  debit: number
  credit: number
  description?: string
}

interface JournalEntry {
  id?: number
  entry_number?: string
  entry_date: string
  reference: string
  description: string
  total_amount?: number
  lines: JournalEntryLine[]
  is_auto_generated?: boolean
  created_at?: string
  user?: any
}

interface FinancialReport {
  title: string
  subtitle: string
  type: string
  data: any
}

export const useAccountingAPI = () => {
  const API_BASE = 'http://localhost:8001/api'
  
  // Reactive state
  const chartOfAccounts = ref<Account[]>([])
  const journalEntries = ref<JournalEntry[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // API Helper function
  const apiCall = async (endpoint: string, options: any = {}): Promise<any> => {
    try {
      const response: any = await $fetch(`${API_BASE}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          // Add auth header if available
          ...(process.client && localStorage.getItem('auth_token') ? {
            'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
          } : {})
        },
        ...options
      })
      return response
    } catch (err: any) {
      console.error('API Error:', err)
      error.value = err.message || 'An error occurred'
      throw err
    }
  }

  // Account Management Functions
  const loadAccounts = async (filters: any = {}) => {
    isLoading.value = true
    error.value = null
    
    try {
      const params = new URLSearchParams()
      if (filters.type) params.append('type', filters.type)
      if (filters.search) params.append('search', filters.search)
      if (filters.active !== undefined) params.append('active', filters.active.toString())
      
      const response = await apiCall(`/accounts?${params.toString()}`)
      
      if (response.success) {
        chartOfAccounts.value = response.data
        return response.data
      } else {
        throw new Error(response.message || 'Failed to load accounts')
      }
    } catch (err: any) {
      // Fallback to localStorage if API fails
      console.warn('API failed, falling back to localStorage:', err)
      const saved = localStorage.getItem('accounting_chart_of_accounts')
      if (saved) {
        chartOfAccounts.value = JSON.parse(saved)
        return chartOfAccounts.value
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const createAccount = async (accountData: Account) => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiCall('/accounts', {
        method: 'POST',
        body: accountData
      })
      
      if (response.success) {
        // Add to local state
        chartOfAccounts.value.push(response.data)
        // Also save to localStorage as backup
        localStorage.setItem('accounting_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
        return response.data
      } else {
        throw new Error(response.message || 'Failed to create account')
      }
    } catch (err: any) {
      // Fallback to localStorage
      console.warn('API failed, using localStorage fallback:', err)
      const newAccount = {
        ...accountData,
        id: Date.now(),
        current_balance: accountData.opening_balance || 0
      }
      chartOfAccounts.value.push(newAccount)
      localStorage.setItem('accounting_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
      return newAccount
    } finally {
      isLoading.value = false
    }
  }

  const updateAccount = async (accountId: number, accountData: Account) => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiCall(`/accounts/${accountId}`, {
        method: 'PUT',
        body: accountData
      })
      
      if (response.success) {
        // Update local state
        const index = chartOfAccounts.value.findIndex(acc => acc.id === accountId)
        if (index !== -1) {
          chartOfAccounts.value[index] = response.data
        }
        localStorage.setItem('accounting_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
        return response.data
      } else {
        throw new Error(response.message || 'Failed to update account')
      }
    } catch (err: any) {
      // Fallback to localStorage
      console.warn('API failed, using localStorage fallback:', err)
      const index = chartOfAccounts.value.findIndex(acc => acc.id === accountId)
      if (index !== -1) {
        chartOfAccounts.value[index] = { ...chartOfAccounts.value[index], ...accountData }
        localStorage.setItem('accounting_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
        return chartOfAccounts.value[index]
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const deleteAccount = async (accountId: number) => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiCall(`/accounts/${accountId}`, {
        method: 'DELETE'
      })
      
      if (response.success) {
        // Remove from local state
        chartOfAccounts.value = chartOfAccounts.value.filter(acc => acc.id !== accountId)
        localStorage.setItem('accounting_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
        return true
      } else {
        throw new Error(response.message || 'Failed to delete account')
      }
    } catch (err: any) {
      // Fallback to localStorage
      console.warn('API failed, using localStorage fallback:', err)
      chartOfAccounts.value = chartOfAccounts.value.filter(acc => acc.id !== accountId)
      localStorage.setItem('accounting_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
      return true
    } finally {
      isLoading.value = false
    }
  }

  const toggleAccountActive = async (accountId: number) => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiCall(`/accounts/${accountId}/toggle-active`, {
        method: 'POST'
      })
      
      if (response.success) {
        // Update local state
        const index = chartOfAccounts.value.findIndex(acc => acc.id === accountId)
        if (index !== -1) {
          chartOfAccounts.value[index] = response.data
        }
        localStorage.setItem('accounting_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
        return response.data
      } else {
        throw new Error(response.message || 'Failed to toggle account status')
      }
    } catch (err: any) {
      // Fallback to localStorage
      console.warn('API failed, using localStorage fallback:', err)
      const index = chartOfAccounts.value.findIndex(acc => acc.id === accountId)
      if (index !== -1) {
        chartOfAccounts.value[index].is_active = !chartOfAccounts.value[index].is_active
        localStorage.setItem('accounting_chart_of_accounts', JSON.stringify(chartOfAccounts.value))
        return chartOfAccounts.value[index]
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // Journal Entry Functions
  const loadJournalEntries = async (filters: any = {}) => {
    isLoading.value = true
    error.value = null
    
    try {
      const params = new URLSearchParams()
      if (filters.start_date) params.append('start_date', filters.start_date)
      if (filters.end_date) params.append('end_date', filters.end_date)
      if (filters.reference) params.append('reference', filters.reference)
      
      const response = await apiCall(`/journal-entries?${params.toString()}`)
      
      if (response.success) {
        journalEntries.value = response.data
        return response.data
      } else {
        throw new Error(response.message || 'Failed to load journal entries')
      }
    } catch (err: any) {
      // Fallback to localStorage
      console.warn('API failed, falling back to localStorage:', err)
      const saved = localStorage.getItem('accounting_journal_entries')
      if (saved) {
        journalEntries.value = JSON.parse(saved)
        return journalEntries.value
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const createJournalEntry = async (entryData: JournalEntry) => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiCall('/journal-entries', {
        method: 'POST',
        body: entryData
      })
      
      if (response.success) {
        // Add to local state
        journalEntries.value.unshift(response.data)
        localStorage.setItem('accounting_journal_entries', JSON.stringify(journalEntries.value))
        return response.data
      } else {
        throw new Error(response.message || 'Failed to create journal entry')
      }
    } catch (err: any) {
      // Fallback to localStorage
      console.warn('API failed, using localStorage fallback:', err)
      const newEntry = {
        ...entryData,
        id: Date.now(),
        entry_number: entryData.reference,
        created_at: new Date().toISOString(),
        total_amount: entryData.lines.reduce((sum, line) => sum + (line.debit || 0), 0)
      }
      journalEntries.value.unshift(newEntry)
      localStorage.setItem('accounting_journal_entries', JSON.stringify(journalEntries.value))
      return newEntry
    } finally {
      isLoading.value = false
    }
  }

  const getNextEntryNumber = async (): Promise<string> => {
    try {
      const response = await apiCall('/journal-entries/next-number')
      if (response.success) {
        return response.data.entry_number
      }
    } catch (err) {
      console.warn('API failed for next entry number, using fallback')
    }
    
    // Fallback logic
    if (journalEntries.value.length === 0) return 'JE-001'
    const lastEntry = journalEntries.value[0]
    if (!lastEntry || !lastEntry.entry_number) return 'JE-001'
    const match = lastEntry.entry_number.match(/JE-(\d+)/)
    if (!match) return 'JE-001'
    const lastNum = parseInt(match[1]) || 0
    return `JE-${String(lastNum + 1).padStart(3, '0')}`
  }

  // Financial Reports Functions
  const generateTrialBalance = async (startDate?: string, endDate?: string): Promise<FinancialReport> => {
    isLoading.value = true
    error.value = null
    
    try {
      const params = new URLSearchParams()
      if (startDate) params.append('start_date', startDate)
      if (endDate) params.append('end_date', endDate)
      
      const response = await apiCall(`/accounting-reports/trial-balance?${params.toString()}`)
      
      if (response.success) {
        return {
          title: response.data.title,
          subtitle: response.data.subtitle,
          type: 'trial_balance',
          data: response.data
        }
      } else {
        throw new Error(response.message || 'Failed to generate trial balance')
      }
    } catch (err: any) {
      console.warn('API failed, using localStorage fallback for trial balance')
      // Fallback to localStorage-based calculation
      return generateLocalTrialBalance()
    } finally {
      isLoading.value = false
    }
  }

  const generateProfitLoss = async (startDate?: string, endDate?: string): Promise<FinancialReport> => {
    isLoading.value = true
    error.value = null
    
    try {
      const params = new URLSearchParams()
      if (startDate) params.append('start_date', startDate)
      if (endDate) params.append('end_date', endDate)
      
      const response = await apiCall(`/accounting-reports/profit-loss?${params.toString()}`)
      
      if (response.success) {
        return {
          title: response.data.title,
          subtitle: response.data.subtitle,
          type: 'profit_loss',
          data: response.data
        }
      } else {
        throw new Error(response.message || 'Failed to generate profit & loss')
      }
    } catch (err: any) {
      console.warn('API failed, using localStorage fallback for P&L')
      return generateLocalProfitLoss()
    } finally {
      isLoading.value = false
    }
  }

  const generateBalanceSheet = async (asOfDate?: string): Promise<FinancialReport> => {
    isLoading.value = true
    error.value = null
    
    try {
      const params = new URLSearchParams()
      if (asOfDate) params.append('as_of_date', asOfDate)
      
      const response = await apiCall(`/accounting-reports/balance-sheet?${params.toString()}`)
      
      if (response.success) {
        return {
          title: response.data.title,
          subtitle: response.data.subtitle,
          type: 'balance_sheet',
          data: response.data
        }
      } else {
        throw new Error(response.message || 'Failed to generate balance sheet')
      }
    } catch (err: any) {
      console.warn('API failed, using localStorage fallback for balance sheet')
      return generateLocalBalanceSheet()
    } finally {
      isLoading.value = false
    }
  }

  // Fallback functions for localStorage-based calculations
  const generateLocalTrialBalance = (): FinancialReport => {
    const accounts = chartOfAccounts.value.map(account => ({
      ...account,
      debit: ['asset', 'expense'].includes(account.type) && (account.current_balance || 0) > 0 
        ? account.current_balance || 0 : 0,
      credit: ['liability', 'equity', 'revenue'].includes(account.type) && (account.current_balance || 0) > 0 
        ? account.current_balance || 0 : 0
    })).filter(acc => acc.debit > 0 || acc.credit > 0)

    const totalDebits = accounts.reduce((sum, acc) => sum + acc.debit, 0)
    const totalCredits = accounts.reduce((sum, acc) => sum + acc.credit, 0)

    return {
      title: 'Trial Balance',
      subtitle: `As of ${new Date().toLocaleDateString()}`,
      type: 'trial_balance',
      data: {
        accounts,
        totalDebits,
        totalCredits,
        isBalanced: Math.abs(totalDebits - totalCredits) < 0.01
      }
    }
  }

  const generateLocalProfitLoss = (): FinancialReport => {
    const revenueAccounts = chartOfAccounts.value
      .filter(acc => acc.type === 'revenue' && acc.is_active)
      .map(acc => ({ ...acc, balance: acc.current_balance || 0 }))
    
    const expenseAccounts = chartOfAccounts.value
      .filter(acc => acc.type === 'expense' && acc.is_active)
      .map(acc => ({ ...acc, balance: acc.current_balance || 0 }))

    const totalRevenue = revenueAccounts.reduce((sum, acc) => sum + acc.balance, 0)
    const totalExpenses = expenseAccounts.reduce((sum, acc) => sum + acc.balance, 0)
    const netIncome = totalRevenue - totalExpenses

    return {
      title: 'Profit & Loss Statement',
      subtitle: `For the period ending ${new Date().toLocaleDateString()}`,
      type: 'profit_loss',
      data: {
        revenueAccounts,
        totalRevenue,
        expenseAccounts,
        totalExpenses,
        netIncome,
        isProfit: netIncome > 0
      }
    }
  }

  const generateLocalBalanceSheet = (): FinancialReport => {
    const assetAccounts = chartOfAccounts.value
      .filter(acc => acc.type === 'asset' && acc.is_active)
      .map(acc => ({ ...acc, balance: acc.current_balance || 0 }))
    
    const liabilityAccounts = chartOfAccounts.value
      .filter(acc => acc.type === 'liability' && acc.is_active)
      .map(acc => ({ ...acc, balance: acc.current_balance || 0 }))
    
    const equityAccounts = chartOfAccounts.value
      .filter(acc => acc.type === 'equity' && acc.is_active)
      .map(acc => ({ ...acc, balance: acc.current_balance || 0 }))

    const totalAssets = assetAccounts.reduce((sum, acc) => sum + acc.balance, 0)
    const totalLiabilities = liabilityAccounts.reduce((sum, acc) => sum + acc.balance, 0)
    const totalEquity = equityAccounts.reduce((sum, acc) => sum + acc.balance, 0)

    return {
      title: 'Balance Sheet',
      subtitle: `As of ${new Date().toLocaleDateString()}`,
      type: 'balance_sheet',
      data: {
        assetAccounts,
        totalAssets,
        liabilityAccounts,
        totalLiabilities,
        equityAccounts,
        totalEquity,
        totalLiabilitiesAndEquity: totalLiabilities + totalEquity,
        isBalanced: Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 0.01
      }
    }
  }

  // Initialize data
  const initializeAccounting = async () => {
    try {
      await Promise.all([
        loadAccounts(),
        loadJournalEntries()
      ])
    } catch (err) {
      console.warn('Failed to initialize accounting data from API, using localStorage fallback')
    }
  }

  return {
    // State
    chartOfAccounts,
    journalEntries,
    isLoading,
    error,
    
    // Account functions
    loadAccounts,
    createAccount,
    updateAccount,
    deleteAccount,
    toggleAccountActive,
    
    // Journal entry functions
    loadJournalEntries,
    createJournalEntry,
    getNextEntryNumber,
    
    // Report functions
    generateTrialBalance,
    generateProfitLoss,
    generateBalanceSheet,
    
    // Initialization
    initializeAccounting
  }
}
