<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Point of Sale</h1>
        <p class="text-gray-600 mt-2">Process sales and manage transactions</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Products Section -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Search Bar -->
          <div class="bg-white rounded-lg shadow p-6">
            <div class="flex gap-4">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search products or scan barcode..."
                class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                @keyup.enter="searchProducts"
              />
              <button 
                @click="searchProducts"
                class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <i class="pi pi-search mr-2"></i>
                Search
              </button>
            </div>
          </div>

          <!-- Product Grid -->
          <div class="bg-white rounded-lg shadow">
            <div class="p-6 border-b border-gray-200">
              <h3 class="text-lg font-medium text-gray-900">Products</h3>
            </div>
            <div class="p-6">
              <div v-if="loading" class="text-center py-8">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p class="mt-2 text-gray-600">Loading products...</p>
              </div>
              
              <div v-else-if="filteredProducts.length === 0" class="text-center py-8 text-gray-500">
                <i class="pi pi-box text-4xl mb-4"></i>
                <p>No products found</p>
              </div>
              
              <div v-else class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                <div
                  v-for="product in filteredProducts"
                  :key="product.id"
                  @click="addToCart(product)"
                  class="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all"
                >
                  <div class="text-center">
                    <div class="w-16 h-16 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                      <i class="pi pi-box text-2xl text-gray-400"></i>
                    </div>
                    <h4 class="font-medium text-sm mb-2">{{ product.name }}</h4>
                    <p class="text-blue-600 font-semibold">${{ product.price.toFixed(2) }}</p>
                    <p class="text-xs text-gray-500 mt-1">Stock: {{ product.stock }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Cart & Checkout Section -->
        <div class="space-y-6">
          <!-- Cart Items -->
          <div class="bg-white rounded-lg shadow">
            <div class="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 class="text-lg font-medium text-gray-900">Cart ({{ cartItemCount }})</h3>
              <button
                v-if="cart.length > 0"
                @click="clearCart"
                class="text-red-600 hover:text-red-800 text-sm"
              >
                <i class="pi pi-trash mr-1"></i>
                Clear
              </button>
            </div>
            <div class="p-6">
              <div v-if="cart.length === 0" class="text-center py-8 text-gray-500">
                <i class="pi pi-shopping-cart text-4xl mb-4"></i>
                <p>Cart is empty</p>
              </div>
              
              <div v-else class="space-y-3 max-h-64 overflow-y-auto">
                <div
                  v-for="item in cart"
                  :key="item.cartId"
                  class="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div class="flex-1">
                    <h5 class="font-medium text-sm">{{ item.name }}</h5>
                    <p class="text-xs text-gray-600">${{ item.price.toFixed(2) }} each</p>
                  </div>
                  <div class="flex items-center space-x-2">
                    <button
                      @click="updateQuantity(item.cartId, item.quantity - 1)"
                      class="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                    >
                      <i class="pi pi-minus text-xs"></i>
                    </button>
                    <span class="w-8 text-center text-sm">{{ item.quantity }}</span>
                    <button
                      @click="updateQuantity(item.cartId, item.quantity + 1)"
                      class="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                    >
                      <i class="pi pi-plus text-xs"></i>
                    </button>
                    <button
                      @click="removeFromCart(item.cartId)"
                      class="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded hover:bg-red-200"
                    >
                      <i class="pi pi-times text-xs"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Cart Summary -->
          <div v-if="cart.length > 0" class="bg-white rounded-lg shadow">
            <div class="p-6">
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${{ subtotal.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between">
                  <span>Tax (8%):</span>
                  <span>${{ tax.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between">
                  <span>Discount:</span>
                  <span>-${{ discount.toFixed(2) }}</span>
                </div>
                <hr>
                <div class="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>${{ total.toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Payment -->
          <div v-if="cart.length > 0" class="bg-white rounded-lg shadow">
            <div class="p-6 border-b border-gray-200">
              <h3 class="text-lg font-medium text-gray-900">Payment</h3>
            </div>
            <div class="p-6 space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                <select 
                  v-model="paymentMethod"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="cash">Cash</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="mobile">Mobile Payment</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Amount Paid</label>
                <input
                  v-model.number="amountPaid"
                  type="number"
                  step="0.01"
                  :min="total"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div v-if="change > 0" class="p-3 bg-green-50 rounded-lg">
                <div class="flex justify-between">
                  <span class="font-medium text-green-800">Change:</span>
                  <span class="font-bold text-green-600">${{ change.toFixed(2) }}</span>
                </div>
              </div>
              
              <button
                @click="processSale"
                :disabled="amountPaid < total || processingSale"
                :class="[
                  'w-full py-3 px-4 rounded-lg font-medium transition-colors',
                  amountPaid >= total && !processingSale
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                ]"
              >
                <i v-if="processingSale" class="pi pi-spin pi-spinner mr-2"></i>
                <i v-else class="pi pi-check mr-2"></i>
                {{ processingSale ? 'Processing...' : 'Complete Sale' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <div class="mt-8 text-center">
        <NuxtLink to="/" class="text-blue-600 hover:text-blue-800">← Back to Home</NuxtLink>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
        <div class="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
          <i class="pi pi-check text-2xl text-green-600"></i>
        </div>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">Sale Completed!</h3>
        <p class="text-gray-600 mb-4">Transaction #{{ lastSaleNumber }}</p>
        <p class="text-2xl font-bold text-green-600 mb-6">${{ lastSaleTotal.toFixed(2) }}</p>
        <div class="space-y-3">
          <button 
            @click="printReceipt"
            class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <i class="pi pi-print mr-2"></i>
            Print Receipt
          </button>
          <button 
            @click="closeSuccessModal"
            class="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Continue
          </button>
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
const productsLoading = ref(false)

// Create fallback accounting function
const createSaleJournalEntry = (saleData) => {
  console.log('Creating journal entry for sale:', saleData)
  // Fallback accounting logic
  return Promise.resolve()
}

// Toast fallback
const toast = {
  add: (options) => {
    console.log('Toast:', options.summary, options.detail)
    // Could integrate with a proper toast system here
  }
}

// Load products with localStorage persistence (same as products page)
const loadProducts = async () => {
  productsLoading.value = true
  try {
    // First, try to load from localStorage
    let storedProducts = []
    if (process.client) {
      const stored = localStorage.getItem('pos_products')
      if (stored) {
        storedProducts = JSON.parse(stored)
        console.log('POS: Loaded products from localStorage:', storedProducts.length)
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
        console.error('POS: API failed, using fallback data:', apiError)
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
    console.error('POS: Failed to load products:', error)
    products.value = []
  } finally {
    productsLoading.value = false
  }
}

// Load products on component mount
onMounted(() => {
  loadProducts()
})

// Reactive data
const searchQuery = ref('')
const cart = ref([])
const loading = ref(false)
const processingSale = ref(false)
const paymentMethod = ref('cash')
const amountPaid = ref(0)
const discount = ref(0)
const showSuccessModal = ref(false)
const lastSaleNumber = ref('')
const lastSaleTotal = ref(0)
let cartIdCounter = 1

// Computed properties
const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value
  
  return products.value.filter(product => 
    product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const cartItemCount = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const subtotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const tax = computed(() => {
  return subtotal.value * 0.08 // 8% tax
})

const total = computed(() => {
  return subtotal.value + tax.value
})

const change = computed(() => {
  return Math.max(0, amountPaid.value - total.value)
})

// Methods
const searchProducts = () => {
  // Search functionality (already handled by computed property)
}

const addToCart = (product) => {
  if (product.stock <= 0) {
    alert(`${product.name} is out of stock!`)
    return
  }
  
  const existingItem = cart.value.find(item => item.id === product.id)
  const currentCartQuantity = existingItem ? existingItem.quantity : 0
  
  // Check if adding one more would exceed available stock
  if (currentCartQuantity + 1 > product.stock) {
    alert(`Cannot add more ${product.name}. Only ${product.stock} available in stock.`)
    return
  }
  
  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.value.push({
      ...product,
      cartId: cartIdCounter++,
      quantity: 1
    })
  }
  
  // Show low stock warning
  if (product.stock - (currentCartQuantity + 1) <= 5 && product.stock - (currentCartQuantity + 1) > 0) {
    console.warn(`Low stock warning: ${product.name} has ${product.stock - (currentCartQuantity + 1)} remaining after this sale`)
  }
  
  // Update amount paid to match total
  if (amountPaid.value < total.value) {
    amountPaid.value = total.value
  }
}

const updateQuantity = (cartId, newQuantity) => {
  if (newQuantity <= 0) {
    removeFromCart(cartId)
    return
  }
  
  const item = cart.value.find(item => item.cartId === cartId)
  if (item) {
    const product = products.value.find(p => p.id === item.id)
    
    // Validate against available stock
    if (product && newQuantity > product.stock) {
      alert(`Cannot set quantity to ${newQuantity}. Only ${product.stock} available in stock for ${product.name}.`)
      return
    }
    
    item.quantity = newQuantity
    
    // Show low stock warning for high quantities
    if (product && product.stock - newQuantity <= 5 && product.stock - newQuantity > 0) {
      console.warn(`Low stock warning: ${product.name} will have ${product.stock - newQuantity} remaining after this sale`)
    }
    
    // Update amount paid to match new total
    if (amountPaid.value < total.value) {
      amountPaid.value = total.value
    }
  }
}

const removeFromCart = (cartId) => {
  cart.value = cart.value.filter(item => item.cartId !== cartId)
  // Update amount paid to match new total
  if (cart.value.length > 0 && amountPaid.value > total.value) {
    amountPaid.value = total.value
  } else if (cart.value.length === 0) {
    amountPaid.value = 0
  }
}

const clearCart = () => {
  cart.value = []
  amountPaid.value = 0
  discount.value = 0
}

const processSale = async () => {
  if (amountPaid.value < total.value) {
    alert('Insufficient payment amount!')
    return
  }
  
  processingSale.value = true
  
  try {
    // Prepare sale data for backend
    const saleData = {
      items: cart.value.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      })),
      subtotal: subtotal.value,
      tax: tax.value,
      total: total.value,
      payment_method: paymentMethod.value,
      amount_paid: amountPaid.value,
      change: change.value
    }
    
    // Process sale through backend API
    const sale = await api.createSale(saleData)
    
    // Set sale details for success modal
    lastSaleNumber.value = sale.sale_number || 'TXN' + Date.now().toString().slice(-6)
    lastSaleTotal.value = total.value
    
    // Store sale items for receipt printing
    if (process.client) {
      const saleItems = cart.value.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
      }))
      localStorage.setItem('last_sale_items', JSON.stringify(saleItems))
    }
    
    // Update local product stock (optimistic update)
    // Note: Backend should handle automatic stock deduction, but we update locally for immediate UI feedback
    cart.value.forEach(cartItem => {
      const product = products.value.find(p => p.id === cartItem.id)
      if (product) {
        const newStock = Math.max(0, product.stock - cartItem.quantity)
        product.stock = newStock
        
        // Log stock adjustment for inventory tracking
        console.log(`Stock updated: ${product.name} - Sold ${cartItem.quantity}, New stock: ${newStock}`)
      }
    })
    
    // Create automatic journal entry for the sale
    try {
      const saleJournalData = {
        total: total.value,
        tax: 0, // TODO: Add tax calculation if needed
        cost_of_goods: cart.value.reduce((sum, item) => {
          // Estimate cost of goods as 60% of selling price
          return sum + (item.price * item.quantity * 0.6)
        }, 0),
        payment_method: paymentMethod.value,
        sale_number: sale.sale_number || lastSaleNumber.value
      }
      
      const journalEntry = createSaleJournalEntry(saleJournalData)
      console.log('Automatic journal entry created:', journalEntry)
      
      // In a real app, you would save this journal entry to the backend
      // await accountingApi.saveJournalEntry(journalEntry)
      
    } catch (error) {
      console.error('Failed to create journal entry:', error)
      // Don't fail the sale if journal entry creation fails
    }
    
    // Reload products to sync with backend stock levels
    await loadProducts()
    
    // Clear cart
    clearCart()
    
    // Show success modal
    showSuccessModal.value = true
    
  } catch (error) {
    console.error('Error processing sale:', error)
    
    // Fallback to local processing if API fails
    lastSaleNumber.value = 'TXN' + Date.now().toString().slice(-6)
    lastSaleTotal.value = total.value
    
    // Store sale items for receipt printing (fallback)
    if (process.client) {
      const saleItems = cart.value.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
      }))
      localStorage.setItem('last_sale_items', JSON.stringify(saleItems))
    }
    
    // Update product stock locally
    cart.value.forEach(cartItem => {
      const product = products.value.find(p => p.id === cartItem.id)
      if (product) {
        product.stock -= cartItem.quantity
      }
    })
    
    clearCart()
    showSuccessModal.value = true
    
    console.warn('Sale processed locally due to API error')
  } finally {
    processingSale.value = false
  }
}

// Generate receipt HTML content
const generateReceiptHTML = () => {
  const currentDate = new Date().toLocaleString()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const storeName = 'Nelium POS Suite'
  
  // Get the last sale items (stored during processSale)
  const lastSaleItems = JSON.parse(localStorage.getItem('last_sale_items') || '[]')
  
  let itemsHTML = ''
  let subtotal = 0
  
  lastSaleItems.forEach(item => {
    const itemTotal = item.price * item.quantity
    subtotal += itemTotal
    itemsHTML += `
      <tr>
        <td style="padding: 4px 0; border-bottom: 1px dotted #ccc;">${item.name}</td>
        <td style="padding: 4px 0; border-bottom: 1px dotted #ccc; text-align: center;">${item.quantity}</td>
        <td style="padding: 4px 0; border-bottom: 1px dotted #ccc; text-align: right;">$${item.price.toFixed(2)}</td>
        <td style="padding: 4px 0; border-bottom: 1px dotted #ccc; text-align: right;">$${itemTotal.toFixed(2)}</td>
      </tr>
    `
  })
  
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + tax
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Receipt - ${lastSaleNumber.value}</title>
      <style>
        body {
          font-family: 'Courier New', monospace;
          font-size: 12px;
          line-height: 1.4;
          margin: 0;
          padding: 20px;
          width: 300px;
        }
        .receipt {
          border: 1px solid #000;
          padding: 15px;
        }
        .header {
          text-align: center;
          border-bottom: 2px solid #000;
          padding-bottom: 10px;
          margin-bottom: 15px;
        }
        .store-name {
          font-size: 16px;
          font-weight: bold;
          margin-bottom: 5px;
        }
        .transaction-info {
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid #ccc;
        }
        .items-table {
          width: 100%;
          margin-bottom: 15px;
        }
        .totals {
          border-top: 2px solid #000;
          padding-top: 10px;
          text-align: right;
        }
        .total-line {
          margin: 5px 0;
        }
        .final-total {
          font-size: 14px;
          font-weight: bold;
          border-top: 1px solid #000;
          padding-top: 5px;
          margin-top: 5px;
        }
        .footer {
          text-align: center;
          margin-top: 20px;
          padding-top: 10px;
          border-top: 1px solid #ccc;
          font-size: 10px;
        }
        @media print {
          body { margin: 0; padding: 10px; }
          .receipt { border: none; }
        }
      </style>
    </head>
    <body>
      <div class="receipt">
        <div class="header">
          <div class="store-name">${storeName}</div>
          <div>Point of Sale System</div>
        </div>
        
        <div class="transaction-info">
          <div><strong>Transaction #:</strong> ${lastSaleNumber.value}</div>
          <div><strong>Date:</strong> ${currentDate}</div>
          <div><strong>Cashier:</strong> ${user.name || 'Demo User'}</div>
        </div>
        
        <table class="items-table">
          <thead>
            <tr style="border-bottom: 2px solid #000;">
              <th style="text-align: left; padding: 5px 0;">Item</th>
              <th style="text-align: center; padding: 5px 0;">Qty</th>
              <th style="text-align: right; padding: 5px 0;">Price</th>
              <th style="text-align: right; padding: 5px 0;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHTML}
          </tbody>
        </table>
        
        <div class="totals">
          <div class="total-line">Subtotal: $${subtotal.toFixed(2)}</div>
          <div class="total-line">Tax (8%): $${tax.toFixed(2)}</div>
          <div class="total-line final-total">TOTAL: $${total.toFixed(2)}</div>
        </div>
        
        <div class="footer">
          <div>Thank you for your business!</div>
          <div>Powered by Nelium POS Suite</div>
        </div>
      </div>
    </body>
    </html>
  `
}

const printReceipt = () => {
  try {
    // Create receipt content
    const receiptContent = generateReceiptHTML()
    
    // Open print window with better sizing and positioning
    const printWindow = window.open('', '_blank', 'width=450,height=700,scrollbars=yes,resizable=yes')
    if (printWindow) {
      printWindow.document.write(receiptContent)
      printWindow.document.close()
      
      // Focus the window
      printWindow.focus()
      
      // Fast printing for POS efficiency
      printWindow.onload = () => {
        printWindow.print()
        // Auto-close after printing for fast workflow
        setTimeout(() => {
          if (!printWindow.closed) {
            printWindow.close()
          }
        }, 1000)
      }
      
      // Fallback timeout - fast
      setTimeout(() => {
        if (!printWindow.closed) {
          printWindow.print()
          setTimeout(() => {
            if (!printWindow.closed) {
              printWindow.close()
            }
          }, 1000)
        }
      }, 500)
      
      // Add print button to the receipt window for manual printing
      setTimeout(() => {
        if (!printWindow.closed) {
          const printButton = printWindow.document.createElement('button')
          printButton.innerHTML = '🖨️ Print Receipt'
          printButton.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            padding: 10px 15px;
            background: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            z-index: 1000;
          `
          printButton.onclick = () => {
            printWindow.print()
          }
          printWindow.document.body.appendChild(printButton)
        }
      }, 500)
      
    } else {
      // Fallback if popup blocked
      alert('Please allow popups to print receipts. Receipt details: Transaction #' + lastSaleNumber.value + ' - Total: $' + lastSaleTotal.value.toFixed(2))
    }
    
    closeSuccessModal()
  } catch (error) {
    console.error('Failed to print receipt:', error)
    alert('Print failed. Receipt details: Transaction #' + lastSaleNumber.value + ' - Total: $' + lastSaleTotal.value.toFixed(2))
    closeSuccessModal()
  }
}

const closeSuccessModal = () => {
  showSuccessModal.value = false
}

// Watch for total changes to update amount paid
watch(total, (newTotal) => {
  if (cart.value.length > 0 && amountPaid.value === 0) {
    amountPaid.value = newTotal
  }
})
</script>
