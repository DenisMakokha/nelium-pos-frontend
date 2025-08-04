// Accounting composable for chart of accounts and journal entries
import { ref } from 'vue'

export const useAccounting = () => {
  
  // Chart of Accounts structure
  const chartOfAccounts = ref([
    // Assets (1000-1999)
    {
      id: 1001,
      code: '1001',
      name: 'Cash',
      type: 'asset',
      category: 'current_asset',
      description: 'Cash on hand and in registers',
      parent_id: null,
      is_active: true
    },
    {
      id: 1002,
      code: '1002',
      name: 'Bank Account',
      type: 'asset',
      category: 'current_asset',
      description: 'Business bank account',
      parent_id: null,
      is_active: true
    },
    {
      id: 1100,
      code: '1100',
      name: 'Accounts Receivable',
      type: 'asset',
      category: 'current_asset',
      description: 'Money owed by customers',
      parent_id: null,
      is_active: true
    },
    {
      id: 1200,
      code: '1200',
      name: 'Inventory',
      type: 'asset',
      category: 'current_asset',
      description: 'Products in stock',
      parent_id: null,
      is_active: true
    },
    {
      id: 1500,
      code: '1500',
      name: 'Equipment',
      type: 'asset',
      category: 'fixed_asset',
      description: 'POS equipment and fixtures',
      parent_id: null,
      is_active: true
    },
    
    // Liabilities (2000-2999)
    {
      id: 2001,
      code: '2001',
      name: 'Accounts Payable',
      type: 'liability',
      category: 'current_liability',
      description: 'Money owed to suppliers',
      parent_id: null,
      is_active: true
    },
    {
      id: 2100,
      code: '2100',
      name: 'Sales Tax Payable',
      type: 'liability',
      category: 'current_liability',
      description: 'Sales tax collected from customers',
      parent_id: null,
      is_active: true
    },
    
    // Equity (3000-3999)
    {
      id: 3001,
      code: '3001',
      name: 'Owner\'s Equity',
      type: 'equity',
      category: 'equity',
      description: 'Owner\'s investment in the business',
      parent_id: null,
      is_active: true
    },
    {
      id: 3100,
      code: '3100',
      name: 'Retained Earnings',
      type: 'equity',
      category: 'equity',
      description: 'Accumulated business profits',
      parent_id: null,
      is_active: true
    },
    
    // Revenue (4000-4999)
    {
      id: 4001,
      code: '4001',
      name: 'Sales Revenue',
      type: 'revenue',
      category: 'operating_revenue',
      description: 'Revenue from product sales',
      parent_id: null,
      is_active: true
    },
    {
      id: 4100,
      code: '4100',
      name: 'Service Revenue',
      type: 'revenue',
      category: 'operating_revenue',
      description: 'Revenue from services',
      parent_id: null,
      is_active: true
    },
    
    // Expenses (5000-5999)
    {
      id: 5001,
      code: '5001',
      name: 'Cost of Goods Sold',
      type: 'expense',
      category: 'cost_of_sales',
      description: 'Direct cost of products sold',
      parent_id: null,
      is_active: true
    },
    {
      id: 5100,
      code: '5100',
      name: 'Rent Expense',
      type: 'expense',
      category: 'operating_expense',
      description: 'Monthly rent payments',
      parent_id: null,
      is_active: true
    },
    {
      id: 5200,
      code: '5200',
      name: 'Utilities Expense',
      type: 'expense',
      category: 'operating_expense',
      description: 'Electricity, water, internet',
      parent_id: null,
      is_active: true
    },
    {
      id: 5300,
      code: '5300',
      name: 'Supplies Expense',
      type: 'expense',
      category: 'operating_expense',
      description: 'Office and store supplies',
      parent_id: null,
      is_active: true
    }
  ])

  // Journal entry structure
  const createJournalEntry = (description: string, entries: Array<{
    account_id: number,
    debit?: number,
    credit?: number,
    description?: string
  }>) => {
    const totalDebits = entries.reduce((sum, entry) => sum + (entry.debit || 0), 0)
    const totalCredits = entries.reduce((sum, entry) => sum + (entry.credit || 0), 0)
    
    if (Math.abs(totalDebits - totalCredits) > 0.01) {
      throw new Error('Journal entry must balance: debits must equal credits')
    }
    
    return {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      description,
      reference: `JE${Date.now().toString().slice(-6)}`,
      entries: entries.map((entry, index) => ({
        id: Date.now() + index,
        account_id: entry.account_id,
        debit: entry.debit || 0,
        credit: entry.credit || 0,
        description: entry.description || description
      })),
      total_debits: totalDebits,
      total_credits: totalCredits,
      created_at: new Date().toISOString()
    }
  }

  // Automatic journal entries for common transactions
  const createSaleJournalEntry = (saleData: {
    total: number,
    tax: number,
    cost_of_goods: number,
    payment_method: string,
    sale_number: string
  }) => {
    const { total, tax, cost_of_goods, payment_method, sale_number } = saleData
    const subtotal = total - tax
    
    // Determine cash/bank account based on payment method
    const cashAccountId = payment_method === 'cash' ? 1001 : 1002
    
    const entries = [
      // Debit Cash/Bank for total amount received
      {
        account_id: cashAccountId,
        debit: total,
        description: `Sale ${sale_number} - ${payment_method} payment`
      },
      // Credit Sales Revenue for subtotal
      {
        account_id: 4001,
        credit: subtotal,
        description: `Sale ${sale_number} - product revenue`
      }
    ]
    
    // Add sales tax entry if applicable
    if (tax > 0) {
      entries.push({
        account_id: 2100,
        credit: tax,
        description: `Sale ${sale_number} - sales tax collected`
      })
    }
    
    // Add cost of goods sold entries if applicable
    if (cost_of_goods > 0) {
      entries.push(
        // Debit Cost of Goods Sold
        {
          account_id: 5001,
          debit: cost_of_goods,
          description: `Sale ${sale_number} - cost of goods sold`
        },
        // Credit Inventory
        {
          account_id: 1200,
          credit: cost_of_goods,
          description: `Sale ${sale_number} - inventory reduction`
        }
      )
    }
    
    return createJournalEntry(`Sale Transaction - ${sale_number}`, entries)
  }

  // Create journal entry for inventory adjustments
  const createInventoryAdjustmentEntry = (adjustmentData: {
    product_name: string,
    quantity: number,
    unit_cost: number,
    type: 'in' | 'out',
    reason: string
  }) => {
    const { product_name, quantity, unit_cost, type, reason } = adjustmentData
    const totalValue = quantity * unit_cost
    
    const entries = []
    
    if (type === 'in') {
      // Stock coming in - increase inventory
      entries.push(
        {
          account_id: 1200, // Inventory
          debit: totalValue,
          description: `Stock in: ${product_name} (${quantity} units)`
        }
      )
      
      // Credit depends on reason
      if (reason === 'purchase') {
        entries.push({
          account_id: 2001, // Accounts Payable
          credit: totalValue,
          description: `Purchase: ${product_name}`
        })
      } else {
        entries.push({
          account_id: 3001, // Owner's Equity (for adjustments)
          credit: totalValue,
          description: `Inventory adjustment: ${product_name}`
        })
      }
    } else {
      // Stock going out - decrease inventory
      entries.push(
        {
          account_id: 1200, // Inventory
          credit: totalValue,
          description: `Stock out: ${product_name} (${quantity} units)`
        }
      )
      
      // Debit depends on reason
      if (reason === 'damage' || reason === 'loss') {
        entries.push({
          account_id: 5300, // Supplies Expense
          debit: totalValue,
          description: `${reason}: ${product_name}`
        })
      } else {
        entries.push({
          account_id: 3001, // Owner's Equity
          debit: totalValue,
          description: `Inventory adjustment: ${product_name}`
        })
      }
    }
    
    return createJournalEntry(`Inventory Adjustment - ${product_name}`, entries)
  }

  // Get account by ID
  const getAccount = (accountId: number) => {
    return chartOfAccounts.value.find((account: any) => account.id === accountId)
  }

  // Get accounts by type
  const getAccountsByType = (type: string) => {
    return chartOfAccounts.value.filter((account: any) => account.type === type && account.is_active)
  }

  // Get accounts by category
  const getAccountsByCategory = (category: string) => {
    return chartOfAccounts.value.filter((account: any) => account.category === category && account.is_active)
  }

  return {
    chartOfAccounts: chartOfAccounts,
    createJournalEntry,
    createSaleJournalEntry,
    createInventoryAdjustmentEntry,
    getAccount,
    getAccountsByType,
    getAccountsByCategory
  }
}
