<template>
  <div class="min-h-screen bg-white">
    <!-- Navigation Header -->
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center">
            <div class="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <span class="text-white font-bold text-xl">N</span>
            </div>
            <span class="ml-3 text-2xl font-bold text-gray-900">Nelium POS</span>
          </div>
          <div class="hidden md:flex items-center space-x-8">
            <a href="#features" class="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
            <a href="#pricing" class="text-gray-600 hover:text-blue-600 transition-colors">Pricing</a>
            <a href="#demo" class="text-gray-600 hover:text-blue-600 transition-colors">Demo</a>
            <Button 
              @click="startDemo"
              class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Try Free Demo
            </Button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div class="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              <i class="pi pi-star-fill mr-2"></i>
              #1 Modern POS Solution
            </div>
            <h1 class="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Transform Your 
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Retail Business
              </span>
            </h1>
            <p class="text-xl text-gray-600 mb-8 leading-relaxed">
              Nelium POS Suite is the complete retail management solution that grows with your business. 
              From point-of-sale to inventory management, accounting, and analytics - everything you need in one powerful platform.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                @click="startDemo"
                class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                <i class="pi pi-play mr-2"></i>
                Start Free Demo
              </Button>
              <Button 
                @click="scrollToFeatures"
                class="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all"
              >
                <i class="pi pi-info-circle mr-2"></i>
                Learn More
              </Button>
            </div>
            <div class="flex items-center space-x-6 text-sm text-gray-500">
              <div class="flex items-center">
                <i class="pi pi-check-circle text-green-500 mr-2"></i>
                No Setup Fees
              </div>
              <div class="flex items-center">
                <i class="pi pi-check-circle text-green-500 mr-2"></i>
                30-Day Free Trial
              </div>
              <div class="flex items-center">
                <i class="pi pi-check-circle text-green-500 mr-2"></i>
                24/7 Support
              </div>
            </div>
          </div>
          <div class="relative">
            <div class="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div class="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white mb-6">
                <div class="flex items-center justify-between mb-4">
                  <h3 class="text-lg font-semibold">Today's Sales</h3>
                  <i class="pi pi-chart-line text-2xl"></i>
                </div>
                <div class="text-3xl font-bold">$12,847.50</div>
                <div class="text-blue-100 text-sm">↗ +23% from yesterday</div>
              </div>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span class="font-medium">Transactions</span>
                  <span class="text-blue-600 font-bold">156</span>
                </div>
                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span class="font-medium">Products Sold</span>
                  <span class="text-green-600 font-bold">342</span>
                </div>
                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span class="font-medium">Avg. Transaction</span>
                  <span class="text-purple-600 font-bold">$82.35</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">Everything Your Business Needs</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Nelium POS Suite combines powerful features with intuitive design to help you manage every aspect of your retail business efficiently.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- POS Feature -->
          <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
              <i class="pi pi-shopping-cart text-2xl text-blue-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Smart Point of Sale</h3>
            <p class="text-gray-600 mb-4">
              Lightning-fast checkout with support for multiple payment methods, receipt printing, and real-time inventory updates.
            </p>
            <ul class="text-sm text-gray-500 space-y-2">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Multi-payment support</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Receipt printing</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Real-time updates</li>
            </ul>
          </div>

          <!-- Inventory Feature -->
          <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
              <i class="pi pi-warehouse text-2xl text-green-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Inventory Management</h3>
            <p class="text-gray-600 mb-4">
              Track stock levels, manage suppliers, and get low-stock alerts. Never run out of your best-selling products again.
            </p>
            <ul class="text-sm text-gray-500 space-y-2">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Automatic stock updates</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Low stock alerts</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Supplier management</li>
            </ul>
          </div>

          <!-- Analytics Feature -->
          <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
              <i class="pi pi-chart-bar text-2xl text-purple-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Business Analytics</h3>
            <p class="text-gray-600 mb-4">
              Comprehensive reports and insights to help you make data-driven decisions and grow your business.
            </p>
            <ul class="text-sm text-gray-500 space-y-2">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Sales reports</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Profit analysis</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Export to Excel/PDF</li>
            </ul>
          </div>

          <!-- Accounting Feature -->
          <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-6">
              <i class="pi pi-calculator text-2xl text-yellow-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Built-in Accounting</h3>
            <p class="text-gray-600 mb-4">
              Automatic journal entries, financial reports, and tax preparation. Keep your books balanced effortlessly.
            </p>
            <ul class="text-sm text-gray-500 space-y-2">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Auto journal entries</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Financial reports</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Tax preparation</li>
            </ul>
          </div>

          <!-- Multi-User Feature -->
          <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
              <i class="pi pi-users text-2xl text-red-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Multi-User Access</h3>
            <p class="text-gray-600 mb-4">
              Role-based permissions for your team. Managers, cashiers, and admins each get the right level of access.
            </p>
            <ul class="text-sm text-gray-500 space-y-2">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Role-based access</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Activity tracking</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>User management</li>
            </ul>
          </div>

          <!-- Cloud Feature -->
          <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
              <i class="pi pi-cloud text-2xl text-indigo-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-4">Cloud-Based</h3>
            <p class="text-gray-600 mb-4">
              Access your business data from anywhere. Automatic backups and updates keep your system secure and current.
            </p>
            <ul class="text-sm text-gray-500 space-y-2">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Access anywhere</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Automatic backups</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-2"></i>Always up-to-date</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Demo & Login Section -->
    <section id="demo" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">Get Started with Nelium POS</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the power of Nelium POS with our interactive demo or sign in to your existing account.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <!-- Login Form -->
          <div class="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 shadow-xl">
            <div class="text-center mb-8">
              <div class="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="pi pi-sign-in text-2xl text-white"></i>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Sign In to Your Account</h3>
              <p class="text-gray-600">Access your Nelium POS dashboard</p>
            </div>

            <form @submit.prevent="handleLogin" class="space-y-6">
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  v-model="loginForm.email"
                  type="email"
                  autocomplete="email"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  v-model="loginForm.password"
                  type="password"
                  autocomplete="current-password"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter your password"
                />
              </div>

              <div class="flex items-center justify-between">
                <label class="flex items-center">
                  <input
                    v-model="loginForm.remember"
                    type="checkbox"
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span class="ml-2 text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" class="text-sm text-blue-600 hover:text-blue-500 transition-colors">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                :disabled="isLoading"
                class="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                <i v-if="isLoading" class="pi pi-spin pi-spinner mr-2"></i>
                <i v-else class="pi pi-sign-in mr-2"></i>
                {{ isLoading ? 'Signing In...' : 'Sign In' }}
              </button>
            </form>

            <!-- Demo Credentials -->
            <div class="mt-8 p-4 bg-white/70 rounded-lg border border-blue-200">
              <h4 class="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                <i class="pi pi-info-circle text-blue-500 mr-2"></i>
                Demo Credentials
              </h4>
              <div class="grid grid-cols-1 gap-2 text-xs text-gray-600">
                <div class="flex justify-between">
                  <span class="font-medium">Admin:</span>
                  <span>admin@nelium.com / password</span>
                </div>
                <div class="flex justify-between">
                  <span class="font-medium">Manager:</span>
                  <span>manager@nelium.com / password</span>
                </div>
                <div class="flex justify-between">
                  <span class="font-medium">Cashier:</span>
                  <span>cashier@nelium.com / password</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Demo Access -->
          <div class="space-y-6">
            <div class="text-center mb-8">
              <div class="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="pi pi-play text-2xl text-white"></i>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Try Interactive Demo</h3>
              <p class="text-gray-600">No signup required - explore instantly</p>
            </div>

            <div class="space-y-4">
              <div class="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 hover:shadow-lg transition-all cursor-pointer" @click="loginAsRole('Super Admin')">
                <div class="flex items-center">
                  <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                    <i class="pi pi-shield text-xl text-white"></i>
                  </div>
                  <div class="flex-1">
                    <h4 class="text-lg font-bold text-gray-900">Super Admin Demo</h4>
                    <p class="text-sm text-gray-600">Full system access & management</p>
                  </div>
                  <i class="pi pi-arrow-right text-blue-600"></i>
                </div>
              </div>

              <div class="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-all cursor-pointer" @click="loginAsRole('Manager')">
                <div class="flex items-center">
                  <div class="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-4">
                    <i class="pi pi-user-edit text-xl text-white"></i>
                  </div>
                  <div class="flex-1">
                    <h4 class="text-lg font-bold text-gray-900">Manager Demo</h4>
                    <p class="text-sm text-gray-600">Operations & reporting access</p>
                  </div>
                  <i class="pi pi-arrow-right text-green-600"></i>
                </div>
              </div>

              <div class="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200 hover:shadow-lg transition-all cursor-pointer" @click="loginAsRole('Cashier')">
                <div class="flex items-center">
                  <div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mr-4">
                    <i class="pi pi-user text-xl text-white"></i>
                  </div>
                  <div class="flex-1">
                    <h4 class="text-lg font-bold text-gray-900">Cashier Demo</h4>
                    <p class="text-sm text-gray-600">Streamlined POS interface</p>
                  </div>
                  <i class="pi pi-arrow-right text-purple-600"></i>
                </div>
              </div>
            </div>

            <div class="text-center pt-6">
              <p class="text-sm text-gray-500 mb-4">Or try our most popular demo</p>
              <button
                @click="startDemo"
                class="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg"
              >
                <i class="pi pi-play mr-2"></i>
                Start Manager Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section id="pricing" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your business size. All plans include free updates and 24/7 support.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Starter Plan -->
          <div class="bg-white rounded-xl p-8 shadow-lg">
            <div class="text-center mb-8">
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Starter</h3>
              <div class="text-4xl font-bold text-gray-900 mb-2">$29<span class="text-lg text-gray-500">/month</span></div>
              <p class="text-gray-600">Perfect for small businesses</p>
            </div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>1 POS Terminal</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Up to 1,000 products</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Basic reporting</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Email support</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Cloud backup</li>
            </ul>
            <Button class="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-medium">
              Start Free Trial
            </Button>
          </div>

          <!-- Professional Plan -->
          <div class="bg-white rounded-xl p-8 shadow-xl border-2 border-blue-500 relative">
            <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span class="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">Most Popular</span>
            </div>
            <div class="text-center mb-8">
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Professional</h3>
              <div class="text-4xl font-bold text-gray-900 mb-2">$79<span class="text-lg text-gray-500">/month</span></div>
              <p class="text-gray-600">For growing businesses</p>
            </div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>5 POS Terminals</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Unlimited products</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Advanced reporting</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Priority support</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Multi-user access</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Accounting integration</li>
            </ul>
            <Button class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium">
              Start Free Trial
            </Button>
          </div>

          <!-- Enterprise Plan -->
          <div class="bg-white rounded-xl p-8 shadow-lg">
            <div class="text-center mb-8">
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
              <div class="text-4xl font-bold text-gray-900 mb-2">$199<span class="text-lg text-gray-500">/month</span></div>
              <p class="text-gray-600">For large operations</p>
            </div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Unlimited terminals</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Unlimited products</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Custom reporting</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>24/7 phone support</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>API access</li>
              <li class="flex items-center"><i class="pi pi-check text-green-500 mr-3"></i>Custom integrations</li>
            </ul>
            <Button class="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
      <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
        <p class="text-xl text-blue-100 mb-8">
          Join thousands of businesses already using Nelium POS to streamline their operations and boost profits.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            @click="startDemo"
            class="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105"
          >
            <i class="pi pi-play mr-2"></i>
            Start Free Demo
          </Button>
          <Button 
            class="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all"
          >
            <i class="pi pi-phone mr-2"></i>
            Schedule Demo Call
          </Button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div class="flex items-center mb-4">
              <div class="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold">N</span>
              </div>
              <span class="ml-2 text-xl font-bold">Nelium POS</span>
            </div>
            <p class="text-gray-400">
              The complete retail management solution for modern businesses.
            </p>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Product</h4>
            <ul class="space-y-2 text-gray-400">
              <li><a href="#" class="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Demo</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Integrations</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Support</h4>
            <ul class="space-y-2 text-gray-400">
              <li><a href="#" class="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Training</a></li>
              <li><a href="#" class="hover:text-white transition-colors">API Docs</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Company</h4>
            <ul class="space-y-2 text-gray-400">
              <li><a href="#" class="hover:text-white transition-colors">About</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Nelium POS Suite. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

definePageMeta({
  layout: false
})

// Reactive data
const loginForm = ref({
  email: '',
  password: '',
  remember: false
})

const isLoading = ref(false)

// Demo credentials for easy access
const demoCredentials = {
  'admin@nelium.com': { role: 'Super Admin', name: 'Admin User' },
  'manager@nelium.com': { role: 'Manager', name: 'Manager User' },
  'cashier@nelium.com': { role: 'Cashier', name: 'Cashier User' }
}

// Methods
const handleLogin = async () => {
  if (!loginForm.value.email || !loginForm.value.password) {
    alert('Please enter both email and password')
    return
  }

  isLoading.value = true

  try {
    // Check if it's a demo credential
    const demoUser = demoCredentials[loginForm.value.email]
    
    if (demoUser && loginForm.value.password === 'password') {
      // Demo login
      const user = {
        id: Math.floor(Math.random() * 1000),
        name: demoUser.name,
        email: loginForm.value.email,
        role: demoUser.role
      }
      
      if (process.client) {
        localStorage.setItem('auth_token', 'demo-token-' + Date.now())
        localStorage.setItem('user', JSON.stringify(user))
        await navigateTo('/dashboard')
      }
    } else {
      // In a real app, this would make an API call
      alert('Invalid credentials. Please use the demo credentials provided.')
    }
  } catch (error) {
    console.error('Login failed:', error)
    alert('Login failed. Please try again.')
  } finally {
    isLoading.value = false
  }
}

const startDemo = () => {
  // Default to Manager role for general demo
  loginAsRole('Manager')
}

const loginAsRole = async (role) => {
  try {
    // Mock login logic without composable
    const mockUsers = {
      'Super Admin': { id: 1, name: 'Admin User', email: 'admin@nelium.com', role: 'Super Admin' },
      'Manager': { id: 2, name: 'Manager User', email: 'manager@nelium.com', role: 'Manager' },
      'Cashier': { id: 3, name: 'Cashier User', email: 'cashier@nelium.com', role: 'Cashier' }
    }
    
    const user = mockUsers[role]
    if (user && process.client) {
      localStorage.setItem('auth_token', 'demo-token-' + Date.now())
      localStorage.setItem('user', JSON.stringify(user))
      await navigateTo('/dashboard')
    }
  } catch (error) {
    console.error('Demo login failed:', error)
  }
}

const scrollToFeatures = () => {
  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
/* Smooth scrolling for anchor links */
html {
  scroll-behavior: smooth;
}

/* Custom animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeInUp {
  animation: fadeInUp 0.6s ease-out;
}
</style>
