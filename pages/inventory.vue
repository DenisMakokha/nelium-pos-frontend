<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Inventory Management</h1>
            <p class="text-gray-600 mt-2">Track and adjust stock levels</p>
          </div>
          <button 
            @click="showAdjustmentModal = true" 
            class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <i class="pi pi-plus"></i>
            Stock Adjustment
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-lg">
              <i class="pi pi-box text-2xl text-blue-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-600">Total Items</p>
              <p class="text-2xl font-bold text-gray-900">{{ totalItems }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-lg">
              <i class="pi pi-arrow-up text-2xl text-green-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-600">Stock In (Today)</p>
              <p class="text-2xl font-bold text-gray-900">{{ todayStockIn }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-3 bg-red-100 rounded-lg">
              <i class="pi pi-arrow-down text-2xl text-red-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-600">Stock Out (Today)</p>
              <p class="text-2xl font-bold text-gray-900">{{ todayStockOut }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-100 rounded-lg">
              <i class="pi pi-exclamation-triangle text-2xl text-yellow-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-600">Low Stock Items</p>
              <p class="text-2xl font-bold text-gray-900">{{ lowStockItems }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-lg shadow p-6 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Search Products</label>
            <input 
              v-model="searchQuery" 
              type="text" 
              placeholder="Search by name..." 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select 
              v-model="selectedCategory" 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Categories</option>
              <option value="beverages">Beverages</option>
              <option value="food">Food</option>
              <option value="snacks">Snacks</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Stock Status</label>
            <select 
              v-model="stockFilter" 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Stock Levels</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock (< 10)</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select 
              v-model="sortBy" 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="name">Name</option>
              <option value="stock">Stock Level</option>
              <option value="category">Category</option>
              <option value="value">Inventory Value</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Inventory Table -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-lg font-medium text-gray-900">Inventory Items ({{ filteredProducts.length }})</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Stock</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Price</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Value</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="product in filteredProducts" :key="product.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                      <i class="pi pi-box text-gray-400"></i>
                    </div>
                    <div>
                      <div class="text-sm font-medium text-gray-900">{{ product.name }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full capitalize">
                    {{ product.category }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">{{ product.stock }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">${{ product.price.toFixed(2) }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">${{ (product.stock * product.price).toFixed(2) }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="{
                    'px-2 py-1 text-xs font-medium rounded-full': true,
                    'bg-red-100 text-red-800': product.stock === 0,
                    'bg-yellow-100 text-yellow-800': product.stock > 0 && product.stock < 10,
                    'bg-green-100 text-green-800': product.stock >= 10
                  }">
                    <span v-if="product.stock === 0">Out of Stock</span>
                    <span v-else-if="product.stock < 10">Low Stock</span>
                    <span v-else>In Stock</span>
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    @click="openAdjustmentModal(product)"
                    class="text-blue-600 hover:text-blue-900 mr-3"
                  >
                    Adjust Stock
                  </button>
                  <button 
                    @click="viewHistory(product)"
                    class="text-gray-600 hover:text-gray-900"
                  >
                    History
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Recent Adjustments -->
      <div class="mt-8 bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-lg font-medium text-gray-900">Recent Stock Adjustments</h3>
        </div>
        <div class="p-6">
          <div v-if="recentAdjustments.length === 0" class="text-center py-8 text-gray-500">
            <i class="pi pi-history text-4xl mb-4"></i>
            <p>No recent adjustments</p>
          </div>
          <div v-else class="space-y-4">
            <div 
              v-for="adjustment in recentAdjustments" 
              :key="adjustment.id"
              class="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div class="flex items-center">
                <div :class="{
                  'w-10 h-10 rounded-lg flex items-center justify-center mr-3': true,
                  'bg-green-100': adjustment.type === 'in',
                  'bg-red-100': adjustment.type === 'out'
                }">
                  <i :class="{
                    'pi': true,
                    'pi-arrow-up text-green-600': adjustment.type === 'in',
                    'pi-arrow-down text-red-600': adjustment.type === 'out'
                  }"></i>
                </div>
                <div>
                  <div class="text-sm font-medium text-gray-900">{{ adjustment.product_name }}</div>
                  <div class="text-xs text-gray-500">{{ adjustment.reason }}</div>
                </div>
              </div>
              <div class="text-right">
                <div :class="{
                  'text-sm font-medium': true,
                  'text-green-600': adjustment.type === 'in',
                  'text-red-600': adjustment.type === 'out'
                }">
                  {{ adjustment.type === 'in' ? '+' : '-' }}{{ adjustment.quantity }}
                </div>
                <div class="text-xs text-gray-500">{{ adjustment.created_at }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <div class="mt-8 text-center">
        <NuxtLink to="/" class="text-blue-600 hover:text-blue-800">← Back to Home</NuxtLink>
      </div>
    </div>

    <!-- Stock Adjustment Modal -->
    <div v-if="showAdjustmentModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-semibold text-gray-900">
            {{ selectedProduct ? 'Adjust Stock' : 'Stock Adjustment' }}
          </h2>
          <button @click="closeAdjustmentModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <form @submit.prevent="submitAdjustment" class="space-y-4">
          <div v-if="!selectedProduct">
            <label class="block text-sm font-medium text-gray-700 mb-2">Product</label>
            <select 
              v-model="adjustmentForm.product_id" 
              required 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Product</option>
              <option v-for="product in products" :key="product.id" :value="product.id">
                {{ product.name }} (Current: {{ product.stock }})
              </option>
            </select>
          </div>

          <div v-else class="p-4 bg-gray-50 rounded-lg">
            <div class="flex items-center">
              <div class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                <i class="pi pi-box text-gray-400"></i>
              </div>
              <div>
                <div class="font-medium text-gray-900">{{ selectedProduct.name }}</div>
                <div class="text-sm text-gray-500">Current Stock: {{ selectedProduct.stock }}</div>
              </div>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Adjustment Type</label>
            <div class="grid grid-cols-2 gap-3">
              <button
                type="button"
                @click="adjustmentForm.type = 'in'"
                :class="{
                  'px-4 py-2 rounded-lg border-2 transition-colors': true,
                  'border-green-500 bg-green-50 text-green-700': adjustmentForm.type === 'in',
                  'border-gray-300 bg-white text-gray-700': adjustmentForm.type !== 'in'
                }"
              >
                <i class="pi pi-arrow-up mr-2"></i>
                Stock In
              </button>
              <button
                type="button"
                @click="adjustmentForm.type = 'out'"
                :class="{
                  'px-4 py-2 rounded-lg border-2 transition-colors': true,
                  'border-red-500 bg-red-50 text-red-700': adjustmentForm.type === 'out',
                  'border-gray-300 bg-white text-gray-700': adjustmentForm.type !== 'out'
                }"
              >
                <i class="pi pi-arrow-down mr-2"></i>
                Stock Out
              </button>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
            <input 
              v-model.number="adjustmentForm.quantity" 
              type="number" 
              min="1" 
              required 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter quantity"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Reason</label>
            <select 
              v-model="adjustmentForm.reason" 
              required 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Reason</option>
              <option value="purchase">Purchase/Restock</option>
              <option value="sale">Sale</option>
              <option value="damage">Damage/Loss</option>
              <option value="return">Customer Return</option>
              <option value="transfer">Transfer</option>
              <option value="correction">Stock Correction</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
            <textarea 
              v-model="adjustmentForm.notes" 
              rows="3" 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Additional notes..."
            ></textarea>
          </div>

          <div class="flex gap-3 pt-6">
            <button 
              type="submit" 
              :disabled="submittingAdjustment"
              class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
            >
              <i v-if="submittingAdjustment" class="pi pi-spin pi-spinner mr-2"></i>
              <i v-else class="pi pi-check mr-2"></i>
              {{ submittingAdjustment ? 'Processing...' : 'Submit Adjustment' }}
            </button>
            <button 
              type="button" 
              @click="closeAdjustmentModal" 
              class="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              <i class="pi pi-times mr-2"></i>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
// Products data from API
const products = ref([])
const recentAdjustments = ref([])
const loading = ref(false)
const { products: productApi, inventory: inventoryApi } = useApi()

// Reactive data
const searchQuery = ref('')
const selectedCategory = ref('')
const stockFilter = ref('')
const sortBy = ref('name')
const showAdjustmentModal = ref(false)
const selectedProduct = ref(null)
const submittingAdjustment = ref(false)

const adjustmentForm = ref({
  product_id: '',
  type: 'in',
  quantity: 1,
  reason: '',
  notes: ''
})

// Load data from backend
const loadData = async () => {
  loading.value = true
  try {
    // Load products
    const productsResponse = await productApi.index()
    products.value = productsResponse.data.data || productsResponse.data

    // Load recent adjustments
    const adjustmentsResponse = await inventoryApi.adjustments({ limit: 10 })
    recentAdjustments.value = adjustmentsResponse.data.data || adjustmentsResponse.data
  } catch (error) {
    console.error('Failed to load inventory data:', error)
    // Fallback to sample data
    products.value = [
      { id: 1, name: 'Coffee', category: 'beverages', price: 4.99, stock: 50 },
      { id: 2, name: 'Tea', category: 'beverages', price: 3.99, stock: 30 },
      { id: 3, name: 'Sandwich', category: 'food', price: 8.99, stock: 20 },
      { id: 4, name: 'Muffin', category: 'snacks', price: 3.49, stock: 25 },
      { id: 5, name: 'Juice', category: 'beverages', price: 5.99, stock: 15 },
      { id: 6, name: 'Salad', category: 'food', price: 12.99, stock: 10 },
      { id: 7, name: 'Cookie', category: 'snacks', price: 2.99, stock: 40 },
      { id: 8, name: 'Smoothie', category: 'beverages', price: 6.99, stock: 12 },
      { id: 9, name: 'Bagel', category: 'food', price: 2.49, stock: 8 },
      { id: 10, name: 'Water', category: 'beverages', price: 1.99, stock: 0 }
    ]
    
    recentAdjustments.value = [
      { id: 1, product_name: 'Coffee', type: 'in', quantity: 20, reason: 'Purchase/Restock', created_at: '2 hours ago' },
      { id: 2, product_name: 'Tea', type: 'out', quantity: 5, reason: 'Sale', created_at: '3 hours ago' },
      { id: 3, product_name: 'Sandwich', type: 'out', quantity: 2, reason: 'Damage/Loss', created_at: '1 day ago' }
    ]
  } finally {
    loading.value = false
  }
}

// Computed properties for stats
const totalItems = computed(() => {
  return products.value.reduce((sum, product) => sum + product.stock, 0)
})

const todayStockIn = computed(() => {
  return recentAdjustments.value
    .filter(adj => adj.type === 'in' && adj.created_at.includes('hour'))
    .reduce((sum, adj) => sum + adj.quantity, 0)
})

const todayStockOut = computed(() => {
  return recentAdjustments.value
    .filter(adj => adj.type === 'out' && adj.created_at.includes('hour'))
    .reduce((sum, adj) => sum + adj.quantity, 0)
})

const lowStockItems = computed(() => {
  return products.value.filter(p => p.stock > 0 && p.stock < 10).length
})

// Computed properties for filtering
const filteredProducts = computed(() => {
  let filtered = products.value

  // Search filter
  if (searchQuery.value) {
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Category filter
  if (selectedCategory.value) {
    filtered = filtered.filter(product => product.category === selectedCategory.value)
  }

  // Stock filter
  if (stockFilter.value) {
    switch (stockFilter.value) {
      case 'in-stock':
        filtered = filtered.filter(product => product.stock > 0)
        break
      case 'low-stock':
        filtered = filtered.filter(product => product.stock > 0 && product.stock < 10)
        break
      case 'out-of-stock':
        filtered = filtered.filter(product => product.stock === 0)
        break
    }
  }

  // Sort
  filtered.sort((a, b) => {
    switch (sortBy.value) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'stock':
        return b.stock - a.stock
      case 'category':
        return a.category.localeCompare(b.category)
      case 'value':
        return (b.stock * b.price) - (a.stock * a.price)
      default:
        return 0
    }
  })

  return filtered
})

// Methods
const openAdjustmentModal = (product = null) => {
  selectedProduct.value = product
  if (product) {
    adjustmentForm.value.product_id = product.id
  }
  showAdjustmentModal.value = true
}

const closeAdjustmentModal = () => {
  showAdjustmentModal.value = false
  selectedProduct.value = null
  adjustmentForm.value = {
    product_id: '',
    type: 'in',
    quantity: 1,
    reason: '',
    notes: ''
  }
}

const submitAdjustment = async () => {
  submittingAdjustment.value = true
  
  try {
    // Prepare adjustment data
    const adjustmentData = {
      ...adjustmentForm.value,
      product_id: selectedProduct.value ? selectedProduct.value.id : adjustmentForm.value.product_id
    }
    
    // Submit to backend API
    await inventoryApi.adjust(adjustmentData)
    
    // Update local product stock
    const product = products.value.find(p => p.id == adjustmentData.product_id)
    if (product) {
      if (adjustmentData.type === 'in') {
        product.stock += adjustmentData.quantity
      } else {
        product.stock = Math.max(0, product.stock - adjustmentData.quantity)
      }
    }
    
    // Reload data to get updated adjustments
    await loadData()
    
    closeAdjustmentModal()
    
  } catch (error) {
    console.error('Failed to submit adjustment:', error)
    
    // Fallback to local adjustment
    const product = products.value.find(p => p.id == adjustmentForm.value.product_id)
    if (product) {
      if (adjustmentForm.value.type === 'in') {
        product.stock += adjustmentForm.value.quantity
      } else {
        product.stock = Math.max(0, product.stock - adjustmentForm.value.quantity)
      }
      
      // Add to recent adjustments locally
      recentAdjustments.value.unshift({
        id: Date.now(),
        product_name: product.name,
        type: adjustmentForm.value.type,
        quantity: adjustmentForm.value.quantity,
        reason: adjustmentForm.value.reason,
        created_at: 'Just now'
      })
    }
    
    closeAdjustmentModal()
    console.warn('Adjustment processed locally due to API error')
  } finally {
    submittingAdjustment.value = false
  }
}

const viewHistory = (product) => {
  // TODO: Implement product history view
  alert(`Viewing history for ${product.name}`)
}

// Load data on component mount
onMounted(() => {
  loadData()
})
</script>
