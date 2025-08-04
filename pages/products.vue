<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Products</h1>
          <p class="text-gray-600 mt-2">Manage your product catalog</p>
        </div>
        <button 
          @click="showAddModal = true"
          class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <i class="pi pi-plus mr-2"></i>
          Add Product
        </button>
      </div>

      <!-- Search and Filters -->
      <div class="bg-white rounded-lg shadow mb-6 p-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search products..."
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select 
              v-model="selectedCategory"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
        </div>
      </div>
      
      <!-- Products Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-lg">
              <i class="pi pi-box text-2xl text-blue-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-600">Total Products</p>
              <p class="text-2xl font-bold text-gray-900">{{ products.length }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-lg">
              <i class="pi pi-check-circle text-2xl text-green-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-600">In Stock</p>
              <p class="text-2xl font-bold text-gray-900">{{ inStockCount }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-100 rounded-lg">
              <i class="pi pi-exclamation-triangle text-2xl text-yellow-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-600">Low Stock</p>
              <p class="text-2xl font-bold text-gray-900">{{ lowStockCount }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center">
            <div class="p-3 bg-red-100 rounded-lg">
              <i class="pi pi-times-circle text-2xl text-red-600"></i>
            </div>
            <div class="ml-4">
              <p class="text-sm text-gray-600">Out of Stock</p>
              <p class="text-2xl font-bold text-gray-900">{{ outOfStockCount }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Products Grid -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-lg font-medium text-gray-900">Products ({{ filteredProducts.length }})</h3>
        </div>
        <div class="p-6">
          <div v-if="filteredProducts.length === 0" class="text-center py-12">
            <i class="pi pi-box text-6xl text-gray-300 mb-4"></i>
            <h3 class="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p class="text-gray-600">Try adjusting your search or filters</p>
          </div>
          
          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div 
              v-for="product in filteredProducts" 
              :key="product.id"
              class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div class="text-center mb-4">
                <div class="w-20 h-20 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <i class="pi pi-box text-3xl text-gray-400"></i>
                </div>
                <h3 class="font-semibold text-lg text-gray-900">{{ product.name }}</h3>
                <p class="text-gray-500 text-sm capitalize">{{ product.category }}</p>
              </div>
              
              <div class="space-y-3 mb-4">
                <div class="flex justify-between items-center">
                  <span class="text-gray-600">Price:</span>
                  <span class="font-semibold text-blue-600">${{ product.price.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-gray-600">Stock:</span>
                  <span :class="{
                    'text-red-600': product.stock === 0,
                    'text-yellow-600': product.stock > 0 && product.stock < 10,
                    'text-green-600': product.stock >= 10
                  }">
                    {{ product.stock }}
                    <span v-if="product.stock === 0" class="text-xs">(Out)</span>
                    <span v-else-if="product.stock < 10" class="text-xs">(Low)</span>
                  </span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-gray-600">Value:</span>
                  <span class="font-medium">${{ (product.price * product.stock).toFixed(2) }}</span>
                </div>
              </div>
              
              <div class="flex gap-2">
                <button 
                  @click="editProduct(product)" 
                  class="flex-1 bg-blue-50 text-blue-600 py-2 px-3 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                >
                  <i class="pi pi-pencil mr-1"></i>
                  Edit
                </button>
                <button 
                  @click="deleteProduct(product.id)" 
                  class="flex-1 bg-red-50 text-red-600 py-2 px-3 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                >
                  <i class="pi pi-trash mr-1"></i>
                  Delete
                </button>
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
    
    <!-- Add/Edit Modal -->
    <div v-if="showAddModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-semibold text-gray-900">
            {{ editingProduct ? 'Edit Product' : 'Add New Product' }}
          </h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>
        
        <form @submit.prevent="saveProduct" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
            <input 
              v-model="productForm.name" 
              type="text" 
              required 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter product name"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select 
              v-model="productForm.category" 
              required 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              <option value="beverages">Beverages</option>
              <option value="food">Food</option>
              <option value="snacks">Snacks</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
            <input 
              v-model.number="productForm.price" 
              type="number" 
              step="0.01" 
              min="0" 
              required 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Stock Quantity</label>
            <input 
              v-model.number="productForm.stock" 
              type="number" 
              min="0" 
              required 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0"
            />
          </div>
          
          <div class="flex gap-3 pt-6">
            <button 
              type="submit" 
              class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <i class="pi pi-check mr-2"></i>
              {{ editingProduct ? 'Update Product' : 'Add Product' }}
            </button>
            <button 
              type="button" 
              @click="closeModal" 
              class="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              <i class="pi pi-times mr-2"></i>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
    
    <!-- Delete Confirmation Modal -->
    <div v-if="showDeleteModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <div class="text-center">
          <div class="w-16 h-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <i class="pi pi-exclamation-triangle text-2xl text-red-600"></i>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Delete Product</h3>
          <p class="text-gray-600 mb-6">Are you sure you want to delete "{{ productToDelete?.name }}"? This action cannot be undone.</p>
          <div class="flex gap-3">
            <button 
              @click="confirmDelete" 
              class="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              <i class="pi pi-trash mr-2"></i>
              Delete
            </button>
            <button 
              @click="showDeleteModal = false" 
              class="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Use the working API composable
const api = useApiSimple()

// Products data from API
const products = ref([])
const loading = ref(false)

// Load products with localStorage persistence
const loadProducts = async () => {
  loading.value = true
  try {
    // First, try to load from localStorage
    let storedProducts = []
    if (process.client) {
      const stored = localStorage.getItem('pos_products')
      if (stored) {
        storedProducts = JSON.parse(stored)
        console.log('Loaded products from localStorage:', storedProducts.length)
      }
    }
    
    // If we have stored products, use them
    if (storedProducts.length > 0) {
      products.value = storedProducts
    } else {
      // Try to load from API
      try {
        const response = await api.getProducts()
        const apiProducts = response.data || response || []
        
        if (apiProducts.length > 0) {
          products.value = apiProducts
          // Store API products in localStorage
          if (process.client) {
            localStorage.setItem('pos_products', JSON.stringify(apiProducts))
          }
        } else {
          // Use fallback sample data
          const fallbackProducts = [
            { id: 1, name: 'Coffee', category: 'Beverages', price: 3.50, stock: 100 },
            { id: 2, name: 'Sandwich', category: 'Food', price: 8.99, stock: 50 },
            { id: 3, name: 'Notebook', category: 'Stationery', price: 12.99, stock: 25 },
            { id: 4, name: 'Pen', category: 'Stationery', price: 1.99, stock: 200 }
          ]
          products.value = fallbackProducts
          // Store fallback products in localStorage
          if (process.client) {
            localStorage.setItem('pos_products', JSON.stringify(fallbackProducts))
          }
        }
      } catch (apiError) {
        console.error('API failed, using fallback data:', apiError)
        // Use fallback sample data
        const fallbackProducts = [
          { id: 1, name: 'Coffee', category: 'Beverages', price: 3.50, stock: 100 },
          { id: 2, name: 'Sandwich', category: 'Food', price: 8.99, stock: 50 },
          { id: 3, name: 'Notebook', category: 'Stationery', price: 12.99, stock: 25 },
          { id: 4, name: 'Pen', category: 'Stationery', price: 1.99, stock: 200 }
        ]
        products.value = fallbackProducts
        // Store fallback products in localStorage
        if (process.client) {
          localStorage.setItem('pos_products', JSON.stringify(fallbackProducts))
        }
      }
    }
  } catch (error) {
    console.error('Failed to load products:', error)
    products.value = []
  } finally {
    loading.value = false
  }
}

// Load products on component mount
onMounted(() => {
  loadProducts()
})

// Reactive data
const searchQuery = ref('')
const selectedCategory = ref('')
const stockFilter = ref('')
const showAddModal = ref(false)
const showDeleteModal = ref(false)
const editingProduct = ref(null)
const productToDelete = ref(null)
const productForm = ref({
  name: '',
  category: '',
  price: 0,
  stock: 0
})

// Computed properties for stats
const inStockCount = computed(() => {
  return products.value.filter(p => p.stock > 0).length
})

const lowStockCount = computed(() => {
  return products.value.filter(p => p.stock > 0 && p.stock < 10).length
})

const outOfStockCount = computed(() => {
  return products.value.filter(p => p.stock === 0).length
})

// Computed properties for filtering
const filteredProducts = computed(() => {
  let filtered = products.value
  
  // Search filter
  if (searchQuery.value) {
    filtered = filtered.filter(product => 
      product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.value.toLowerCase())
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
  
  return filtered
})

// Methods
const editProduct = (product) => {
  editingProduct.value = product
  productForm.value = { ...product }
  showAddModal.value = true
}

const deleteProduct = (productId) => {
  const product = products.value.find(p => p.id === productId)
  if (product) {
    productToDelete.value = product
    showDeleteModal.value = true
  }
}

const confirmDelete = async () => {
  if (productToDelete.value) {
    try {
      try {
        await api.deleteProduct(productToDelete.value.id)
        alert('Product deleted successfully!')
      } catch (apiError) {
        console.warn('API delete failed, deleting locally:', apiError)
        alert('Product deleted locally (API unavailable)')
      }
      
      // Always delete locally and persist to localStorage
      products.value = products.value.filter(p => p.id !== productToDelete.value.id)
      
      // Persist to localStorage
      if (process.client) {
        localStorage.setItem('pos_products', JSON.stringify(products.value))
        console.log('Products persisted to localStorage after deletion:', products.value.length)
      }
      
      showDeleteModal.value = false
      productToDelete.value = null
    } catch (error) {
      console.error('Failed to delete product:', error)
      alert('Failed to delete product. Please try again.')
    }
  }
}

const saveProduct = async () => {
  try {
    if (editingProduct.value) {
      // Update existing product
      try {
        const updatedProduct = await api.updateProduct(editingProduct.value.id, productForm.value)
        const index = products.value.findIndex(p => p.id === editingProduct.value.id)
        if (index !== -1) {
          products.value[index] = { ...productForm.value, id: editingProduct.value.id }
        }
        alert('Product updated successfully!')
      } catch (apiError) {
        // Fallback: Update locally if API fails
        const index = products.value.findIndex(p => p.id === editingProduct.value.id)
        if (index !== -1) {
          products.value[index] = { ...productForm.value, id: editingProduct.value.id }
        }
        alert('Product updated locally (API unavailable)')
      }
    } else {
      // Add new product
      let productToAdd
      try {
        const newProduct = await api.createProduct(productForm.value)
        // Add the new product to the local list with API response data
        productToAdd = {
          ...productForm.value,
          id: newProduct.id || Date.now(), // Use API ID or generate one
          ...newProduct // Merge any additional data from API
        }
        alert('Product added successfully!')
      } catch (apiError) {
        // Fallback: Add product locally if API fails
        productToAdd = {
          ...productForm.value,
          id: Date.now(), // Generate a temporary ID
          created_at: new Date().toISOString()
        }
        alert('Product added locally (API unavailable)')
      }
      
      products.value.push(productToAdd)
    }
    
    // Always persist to localStorage after any change
    if (process.client) {
      localStorage.setItem('pos_products', JSON.stringify(products.value))
      console.log('Products persisted to localStorage:', products.value.length)
    }
    
    closeModal()
  } catch (error) {
    console.error('Failed to save product:', error)
    alert('Failed to save product. Please try again.')
  }
}

const closeModal = () => {
  showAddModal.value = false
  editingProduct.value = null
  productForm.value = {
    name: '',
    category: '',
    price: 0,
    stock: 0
  }
}
</script>
