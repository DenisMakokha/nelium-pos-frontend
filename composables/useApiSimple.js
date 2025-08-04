// Simplified API composable without TypeScript issues
export const useApiSimple = () => {
  const baseURL = 'http://127.0.0.1:8001/api'
  
  // Simple fetch wrapper
  const apiCall = async (endpoint, options = {}) => {
    try {
      const token = process.client ? localStorage.getItem('auth_token') : null
      
      const response = await fetch(`${baseURL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
          ...options.headers
        },
        ...options
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('API call failed:', error)
      throw error
    }
  }
  
  return {
    // Dashboard endpoints
    getDashboardStats: () => apiCall('/dashboard/stats'),
    getRecentSales: (limit = 10) => apiCall(`/dashboard/recent-sales?limit=${limit}`),
    
    // Products endpoints
    getProducts: (params = {}) => {
      const query = new URLSearchParams(params).toString()
      return apiCall(`/products${query ? '?' + query : ''}`)
    },
    getProduct: (id) => apiCall(`/products/${id}`),
    createProduct: (data) => apiCall('/products', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    updateProduct: (id, data) => apiCall(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
    deleteProduct: (id) => apiCall(`/products/${id}`, {
      method: 'DELETE'
    }),
    
    // Sales endpoints
    getSales: (params = {}) => {
      const query = new URLSearchParams(params).toString()
      return apiCall(`/sales${query ? '?' + query : ''}`)
    },
    getSale: (id) => apiCall(`/sales/${id}`),
    createSale: (data) => apiCall('/sales', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    getSaleReceipt: (id) => apiCall(`/sales/${id}/receipt`),
    
    // Inventory endpoints
    getInventoryAdjustments: (params = {}) => {
      const query = new URLSearchParams(params).toString()
      return apiCall(`/inventory/adjustments${query ? '?' + query : ''}`)
    },
    createInventoryAdjustment: (data) => apiCall('/inventory/adjustments', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    
    // Users endpoints (for admin/manager)
    getUsers: (params = {}) => {
      const query = new URLSearchParams(params).toString()
      return apiCall(`/users${query ? '?' + query : ''}`)
    },
    getUser: (id) => apiCall(`/users/${id}`),
    createUser: (data) => apiCall('/users', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    updateUser: (id, data) => apiCall(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
    deleteUser: (id) => apiCall(`/users/${id}`, {
      method: 'DELETE'
    })
  }
}
