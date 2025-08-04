import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8001/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  withCredentials: true
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    if (process.client) {
      const token = localStorage.getItem('auth_token')
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (process.client) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user')
        console.error('Authentication failed')
      }
    }
    return Promise.reject(error)
  }
)

export const useApi = () => {
  // API service methods
  return {
    api,
    
    // Authentication
    auth: {
      login: (credentials: any) => api.post('/auth/login', credentials),
      logout: () => api.post('/auth/logout'),
      me: () => api.get('/auth/me'),
      csrf: () => api.get('/sanctum/csrf-cookie')
    },
    
    // Products
    products: {
      index: (params: any = {}) => api.get('/products', { params }),
      show: (id: any) => api.get(`/products/${id}`),
      store: (data: any) => api.post('/products', data),
      update: (id: any, data: any) => api.put(`/products/${id}`, data),
      destroy: (id: any) => api.delete(`/products/${id}`)
    },
    
    // Sales
    sales: {
      index: (params: any = {}) => api.get('/sales', { params }),
      show: (id: any) => api.get(`/sales/${id}`),
      store: (data: any) => api.post('/sales', data),
      receipt: (id: any) => api.get(`/sales/${id}/receipt`)
    },
    
    // Dashboard
    dashboard: {
      stats: () => api.get('/dashboard/stats'),
      recentSales: (limit: number = 5) => api.get(`/dashboard/recent-sales?limit=${limit}`)
    },
    
    // Inventory
    inventory: {
      adjustments: (params: any = {}) => api.get('/inventory/adjustments', { params }),
      adjust: (data: any) => api.post('/inventory/adjustments', data)
    }
  }
}


