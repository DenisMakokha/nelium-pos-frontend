export default defineNuxtConfig({
  devtools: { enabled: true },
  ssr: false,
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss'
  ],
  css: [
    'primeicons/primeicons.css'
  ],
  typescript: {
    strict: false,
    typeCheck: false
  },
  vite: {
    server: {
      hmr: {
        overlay: false
      }
    }
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://127.0.0.1:8001/api'
    }
  }
})
