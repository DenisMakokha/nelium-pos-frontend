<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
            <p class="mt-1 text-sm text-gray-500">Business intelligence and financial reporting</p>
          </div>
          <div class="flex space-x-3">
            <Button 
              @click="refreshAllData"
              icon="pi pi-refresh" 
              label="Refresh Data" 
              class="p-button-outlined"
              :loading="refreshing"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Report Categories -->
      <div class="mb-8">
        <nav class="flex space-x-8">
          <button
            @click="activeCategory = 'sales'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeCategory === 'sales' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Sales Reports
          </button>
          <button
            @click="activeCategory = 'inventory'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeCategory === 'inventory' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Inventory Reports
          </button>
          <button
            @click="activeCategory = 'financial'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeCategory === 'financial' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Financial Reports
          </button>
          <button
            @click="activeCategory = 'analytics'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeCategory === 'analytics' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Analytics
          </button>
        </nav>
      </div>

      <!-- Sales Reports -->
      <div v-if="activeCategory === 'sales'" class="space-y-6">
        <!-- Date Range Filter -->
        <div class="bg-white p-4 rounded-lg shadow">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <Calendar 
                v-model="salesDateRange" 
                selectionMode="range" 
                :manualInput="false"
                placeholder="Select date range"
                class="w-full"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
              <Dropdown 
                v-model="selectedPaymentMethod" 
                :options="paymentMethods"
                optionLabel="label"
                optionValue="value"
                placeholder="All Methods"
                class="w-full"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Product Category</label>
              <Dropdown 
                v-model="selectedCategory" 
                :options="productCategories"
                optionLabel="label"
                optionValue="value"
                placeholder="All Categories"
                class="w-full"
              />
            </div>
            <div class="flex items-end">
              <Button 
                @click="generateSalesReport"
                label="Generate Report" 
                class="p-button-primary w-full"
                :loading="generatingReport"
              />
            </div>
          </div>
        </div>

        <!-- Sales Summary Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-dollar text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Total Sales</p>
                <p class="text-2xl font-semibold text-gray-900">${{ salesSummary.totalSales.toFixed(2) }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-shopping-cart text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Transactions</p>
                <p class="text-2xl font-semibold text-gray-900">{{ salesSummary.totalTransactions }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-chart-line text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Avg. Transaction</p>
                <p class="text-2xl font-semibold text-gray-900">${{ salesSummary.avgTransaction.toFixed(2) }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-box text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Items Sold</p>
                <p class="text-2xl font-semibold text-gray-900">{{ salesSummary.totalItems }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sales Report Table -->
        <div class="bg-white rounded-lg shadow overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 class="text-lg font-medium text-gray-900">Sales Transactions</h3>
            <div class="flex space-x-2">
              <Button 
                @click="exportToExcel('sales')"
                icon="pi pi-file-excel" 
                label="Export Excel"
                class="p-button-success p-button-sm"
              />
              <Button 
                @click="exportToPDF('sales')"
                icon="pi pi-file-pdf" 
                label="Export PDF"
                class="p-button-danger p-button-sm"
              />
            </div>
          </div>
          <DataTable 
            :value="salesReport" 
            :paginator="true" 
            :rows="15"
            class="p-datatable-sm"
            responsiveLayout="scroll"
          >
            <Column field="date" header="Date" sortable>
              <template #body="{ data }">
                {{ formatDate(data.date) }}
              </template>
            </Column>
            <Column field="sale_number" header="Sale #" sortable></Column>
            <Column field="customer" header="Customer"></Column>
            <Column field="items" header="Items" sortable>
              <template #body="{ data }">
                {{ data.items.length }}
              </template>
            </Column>
            <Column field="payment_method" header="Payment" sortable>
              <template #body="{ data }">
                <Tag 
                  :value="data.payment_method.toUpperCase()" 
                  :severity="getPaymentMethodSeverity(data.payment_method)"
                />
              </template>
            </Column>
            <Column field="total" header="Total" sortable>
              <template #body="{ data }">
                <span class="font-medium">${{ data.total.toFixed(2) }}</span>
              </template>
            </Column>
          </DataTable>
        </div>
      </div>

      <!-- Inventory Reports -->
      <div v-if="activeCategory === 'inventory'" class="space-y-6">
        <!-- Inventory Summary Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-box text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Total Products</p>
                <p class="text-2xl font-semibold text-gray-900">{{ inventorySummary.totalProducts }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-check-circle text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">In Stock</p>
                <p class="text-2xl font-semibold text-gray-900">{{ inventorySummary.inStock }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-exclamation-triangle text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Low Stock</p>
                <p class="text-2xl font-semibold text-gray-900">{{ inventorySummary.lowStock }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-red-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-times-circle text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Out of Stock</p>
                <p class="text-2xl font-semibold text-gray-900">{{ inventorySummary.outOfStock }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Inventory Reports Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Low Stock Report -->
          <div class="bg-white rounded-lg shadow">
            <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 class="text-lg font-medium text-gray-900">Low Stock Alert</h3>
              <Button 
                @click="exportToExcel('low-stock')"
                icon="pi pi-file-excel" 
                class="p-button-success p-button-sm"
              />
            </div>
            <div class="p-6">
              <DataTable 
                :value="lowStockProducts" 
                class="p-datatable-sm"
                responsiveLayout="scroll"
              >
                <Column field="name" header="Product"></Column>
                <Column field="stock" header="Stock" sortable>
                  <template #body="{ data }">
                    <Tag 
                      :value="data.stock" 
                      severity="warning"
                    />
                  </template>
                </Column>
                <Column field="category" header="Category"></Column>
              </DataTable>
            </div>
          </div>

          <!-- Top Selling Products -->
          <div class="bg-white rounded-lg shadow">
            <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 class="text-lg font-medium text-gray-900">Top Selling Products</h3>
              <Button 
                @click="exportToExcel('top-products')"
                icon="pi pi-file-excel" 
                class="p-button-success p-button-sm"
              />
            </div>
            <div class="p-6">
              <DataTable 
                :value="topSellingProducts" 
                class="p-datatable-sm"
                responsiveLayout="scroll"
              >
                <Column field="name" header="Product"></Column>
                <Column field="sold_quantity" header="Sold" sortable>
                  <template #body="{ data }">
                    <span class="font-medium">{{ data.sold_quantity }}</span>
                  </template>
                </Column>
                <Column field="revenue" header="Revenue" sortable>
                  <template #body="{ data }">
                    <span class="font-medium">${{ data.revenue.toFixed(2) }}</span>
                  </template>
                </Column>
              </DataTable>
            </div>
          </div>
        </div>
      </div>

      <!-- Financial Reports -->
      <div v-if="activeCategory === 'financial'" class="space-y-6">
        <!-- Financial Report Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Profit & Loss -->
          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-900">Profit & Loss</h3>
              <i class="pi pi-chart-line text-2xl text-green-600"></i>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600">Revenue:</span>
                <span class="font-medium">${{ financialSummary.revenue.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">COGS:</span>
                <span class="font-medium">${{ financialSummary.cogs.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between border-t pt-2">
                <span class="font-medium">Gross Profit:</span>
                <span class="font-bold text-green-600">${{ financialSummary.grossProfit.toFixed(2) }}</span>
              </div>
            </div>
            <Button 
              @click="generateProfitLoss"
              label="Full Report" 
              class="p-button-outlined w-full mt-4"
            />
          </div>

          <!-- Cash Flow -->
          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-900">Cash Flow</h3>
              <i class="pi pi-wallet text-2xl text-blue-600"></i>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600">Cash Sales:</span>
                <span class="font-medium">${{ financialSummary.cashSales.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Card Sales:</span>
                <span class="font-medium">${{ financialSummary.cardSales.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between border-t pt-2">
                <span class="font-medium">Total Inflow:</span>
                <span class="font-bold text-blue-600">${{ financialSummary.totalInflow.toFixed(2) }}</span>
              </div>
            </div>
            <Button 
              @click="generateCashFlow"
              label="Full Report" 
              class="p-button-outlined w-full mt-4"
            />
          </div>

          <!-- Trial Balance -->
          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-900">Trial Balance</h3>
              <i class="pi pi-balance-scale text-2xl text-purple-600"></i>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600">Total Debits:</span>
                <span class="font-medium">${{ financialSummary.totalDebits.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Total Credits:</span>
                <span class="font-medium">${{ financialSummary.totalCredits.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between border-t pt-2">
                <span class="font-medium">Balance:</span>
                <span :class="financialSummary.isBalanced ? 'font-bold text-green-600' : 'font-bold text-red-600'">
                  {{ financialSummary.isBalanced ? 'Balanced ✓' : 'Out of Balance ✗' }}
                </span>
              </div>
            </div>
            <Button 
              @click="generateTrialBalance"
              label="Full Report" 
              class="p-button-outlined w-full mt-4"
            />
          </div>
        </div>
      </div>

      <!-- Analytics Dashboard -->
      <div v-if="activeCategory === 'analytics'" class="space-y-6">
        <!-- Analytics Charts Placeholder -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Sales Trend (Last 30 Days)</h3>
            <div class="h-64 flex items-center justify-center bg-gray-50 rounded">
              <div class="text-center">
                <i class="pi pi-chart-line text-4xl text-gray-400 mb-2"></i>
                <p class="text-gray-500">Chart visualization would go here</p>
                <p class="text-sm text-gray-400">Integration with Chart.js or similar</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Product Performance</h3>
            <div class="h-64 flex items-center justify-center bg-gray-50 rounded">
              <div class="text-center">
                <i class="pi pi-chart-bar text-4xl text-gray-400 mb-2"></i>
                <p class="text-gray-500">Chart visualization would go here</p>
                <p class="text-sm text-gray-400">Bar chart showing top products</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Key Performance Indicators -->
        <div class="bg-white p-6 rounded-lg shadow">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Key Performance Indicators</h3>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="text-center">
              <div class="text-3xl font-bold text-blue-600">{{ kpis.salesGrowth }}%</div>
              <div class="text-sm text-gray-500">Sales Growth</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-green-600">{{ kpis.inventoryTurnover }}x</div>
              <div class="text-sm text-gray-500">Inventory Turnover</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-purple-600">{{ kpis.profitMargin }}%</div>
              <div class="text-sm text-gray-500">Profit Margin</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-yellow-600">{{ kpis.customerSatisfaction }}%</div>
              <div class="text-sm text-gray-500">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useApi } from '~/composables/useApi'

definePageMeta({
  layout: 'default'
})

const { sales: salesApi, products: productApi, dashboard: dashboardApi } = useApi()

// Reactive data
const activeCategory = ref('sales')
const refreshing = ref(false)
const generatingReport = ref(false)

// Sales report data
const salesDateRange = ref([
  new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
  new Date() // today
])
const selectedPaymentMethod = ref(null)
const selectedCategory = ref(null)
const salesReport = ref([])
const salesSummary = ref({
  totalSales: 0,
  totalTransactions: 0,
  avgTransaction: 0,
  totalItems: 0
})

// Inventory report data
const inventorySummary = ref({
  totalProducts: 0,
  inStock: 0,
  lowStock: 0,
  outOfStock: 0
})
const lowStockProducts = ref([])
const topSellingProducts = ref([])

// Financial report data
const financialSummary = ref({
  revenue: 0,
  cogs: 0,
  grossProfit: 0,
  cashSales: 0,
  cardSales: 0,
  totalInflow: 0,
  totalDebits: 0,
  totalCredits: 0,
  isBalanced: true
})

// Analytics data
const kpis = ref({
  salesGrowth: 12.5,
  inventoryTurnover: 4.2,
  profitMargin: 35.8,
  customerSatisfaction: 94
})

// Options
const paymentMethods = [
  { label: 'Cash', value: 'cash' },
  { label: 'Card', value: 'card' },
  { label: 'Digital', value: 'digital' }
]

const productCategories = [
  { label: 'Electronics', value: 'electronics' },
  { label: 'Clothing', value: 'clothing' },
  { label: 'Food & Beverage', value: 'food' },
  { label: 'Books', value: 'books' }
]

// Methods
const refreshAllData = async () => {
  refreshing.value = true
  try {
    await Promise.all([
      loadSalesData(),
      loadInventoryData(),
      loadFinancialData()
    ])
  } catch (error) {
    console.error('Error refreshing data:', error)
  } finally {
    refreshing.value = false
  }
}

const loadSalesData = async () => {
  try {
    // In real app, this would call API with date range and filters
    // const response = await salesApi.getReport({ 
    //   startDate: salesDateRange.value[0],
    //   endDate: salesDateRange.value[1],
    //   paymentMethod: selectedPaymentMethod.value
    // })
    
    // Sample data for demonstration
    salesReport.value = [
      {
        id: 1,
        date: '2024-01-20',
        sale_number: 'TXN001',
        customer: 'Walk-in Customer',
        items: [{ name: 'Product A', quantity: 2 }],
        payment_method: 'cash',
        total: 45.99
      },
      {
        id: 2,
        date: '2024-01-20',
        sale_number: 'TXN002',
        customer: 'John Doe',
        items: [{ name: 'Product B', quantity: 1 }],
        payment_method: 'card',
        total: 29.99
      }
    ]
    
    salesSummary.value = {
      totalSales: salesReport.value.reduce((sum, sale) => sum + sale.total, 0),
      totalTransactions: salesReport.value.length,
      avgTransaction: salesReport.value.length > 0 
        ? salesReport.value.reduce((sum, sale) => sum + sale.total, 0) / salesReport.value.length 
        : 0,
      totalItems: salesReport.value.reduce((sum, sale) => sum + sale.items.length, 0)
    }
  } catch (error) {
    console.error('Error loading sales data:', error)
  }
}

const loadInventoryData = async () => {
  try {
    // Sample data for demonstration
    inventorySummary.value = {
      totalProducts: 156,
      inStock: 142,
      lowStock: 8,
      outOfStock: 6
    }
    
    lowStockProducts.value = [
      { name: 'Wireless Headphones', stock: 3, category: 'Electronics' },
      { name: 'Coffee Mug', stock: 2, category: 'Kitchen' },
      { name: 'Notebook', stock: 4, category: 'Stationery' }
    ]
    
    topSellingProducts.value = [
      { name: 'Smartphone Case', sold_quantity: 45, revenue: 1125.00 },
      { name: 'Water Bottle', sold_quantity: 38, revenue: 760.00 },
      { name: 'Desk Lamp', sold_quantity: 32, revenue: 1280.00 }
    ]
  } catch (error) {
    console.error('Error loading inventory data:', error)
  }
}

const loadFinancialData = async () => {
  try {
    // Sample data for demonstration
    financialSummary.value = {
      revenue: 15420.50,
      cogs: 9252.30,
      grossProfit: 6168.20,
      cashSales: 8230.25,
      cardSales: 7190.25,
      totalInflow: 15420.50,
      totalDebits: 15420.50,
      totalCredits: 15420.50,
      isBalanced: true
    }
  } catch (error) {
    console.error('Error loading financial data:', error)
  }
}

const generateSalesReport = async () => {
  generatingReport.value = true
  try {
    await loadSalesData()
  } finally {
    generatingReport.value = false
  }
}

const exportToExcel = (reportType) => {
  console.log(`Exporting ${reportType} to Excel`)
  // In real app, this would generate and download Excel file
  alert(`Excel export for ${reportType} would be generated here`)
}

const exportToPDF = (reportType) => {
  console.log(`Exporting ${reportType} to PDF`)
  // In real app, this would generate and download PDF file
  alert(`PDF export for ${reportType} would be generated here`)
}

const generateProfitLoss = () => {
  console.log('Generating Profit & Loss report')
  alert('Detailed P&L report would be generated here')
}

const generateCashFlow = () => {
  console.log('Generating Cash Flow report')
  alert('Detailed cash flow report would be generated here')
}

const generateTrialBalance = () => {
  console.log('Generating Trial Balance report')
  alert('Detailed trial balance would be generated here')
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString()
}

const getPaymentMethodSeverity = (method) => {
  const severityMap = {
    cash: 'success',
    card: 'info',
    digital: 'warning'
  }
  return severityMap[method] || 'secondary'
}

// Initialize data on mount
onMounted(() => {
  refreshAllData()
})
</script>
