<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">User Management</h1>
            <p class="mt-1 text-sm text-gray-500">Manage users, roles, and permissions</p>
          </div>
          <div class="flex space-x-3">
            <Button 
              @click="showAddUserModal = true"
              icon="pi pi-plus" 
              label="Add User" 
              class="p-button-primary"
            />
            <Button 
              @click="showRoleModal = true"
              icon="pi pi-shield" 
              label="Manage Roles" 
              class="p-button-outlined"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Tabs -->
      <div class="mb-6">
        <nav class="flex space-x-8">
          <button
            @click="activeTab = 'users'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeTab === 'users' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Users
          </button>
          <button
            @click="activeTab = 'roles'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeTab === 'roles' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Roles & Permissions
          </button>
          <button
            @click="activeTab = 'activity'"
            :class="[
              'py-2 px-1 border-b-2 font-medium text-sm',
              activeTab === 'activity' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Activity Log
          </button>
        </nav>
      </div>

      <!-- Users Tab -->
      <div v-if="activeTab === 'users'" class="space-y-6">
        <!-- User Stats -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-users text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Total Users</p>
                <p class="text-2xl font-semibold text-gray-900">{{ userStats.total }}</p>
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
                <p class="text-sm font-medium text-gray-500">Active Users</p>
                <p class="text-2xl font-semibold text-gray-900">{{ userStats.active }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-shield text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Admins</p>
                <p class="text-2xl font-semibold text-gray-900">{{ userStats.admins }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-lg shadow">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                  <i class="pi pi-clock text-white"></i>
                </div>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-500">Online Now</p>
                <p class="text-2xl font-semibold text-gray-900">{{ userStats.online }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- User Filters -->
        <div class="bg-white p-4 rounded-lg shadow">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <InputText 
                v-model="userSearch" 
                placeholder="Search users..."
                class="w-full"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <Dropdown 
                v-model="selectedRole" 
                :options="roles"
                optionLabel="name"
                optionValue="id"
                placeholder="All Roles"
                class="w-full"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <Dropdown 
                v-model="selectedStatus" 
                :options="statusOptions"
                optionLabel="label"
                optionValue="value"
                placeholder="All Status"
                class="w-full"
              />
            </div>
            <div class="flex items-end">
              <Button 
                @click="clearUserFilters"
                label="Clear Filters" 
                class="p-button-outlined w-full"
              />
            </div>
          </div>
        </div>

        <!-- Users Table -->
        <div class="bg-white rounded-lg shadow overflow-hidden">
          <DataTable 
            :value="filteredUsers" 
            :paginator="true" 
            :rows="15"
            class="p-datatable-sm"
            responsiveLayout="scroll"
          >
            <Column field="avatar" header="" class="w-16">
              <template #body="{ data }">
                <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <span class="text-white font-medium">{{ data.name.charAt(0).toUpperCase() }}</span>
                </div>
              </template>
            </Column>
            <Column field="name" header="Name" sortable></Column>
            <Column field="email" header="Email" sortable></Column>
            <Column field="role" header="Role" sortable>
              <template #body="{ data }">
                <Tag 
                  :value="data.role" 
                  :severity="getRoleSeverity(data.role)"
                />
              </template>
            </Column>
            <Column field="status" header="Status" sortable>
              <template #body="{ data }">
                <Tag 
                  :value="data.status" 
                  :severity="data.status === 'active' ? 'success' : 'danger'"
                />
              </template>
            </Column>
            <Column field="last_login" header="Last Login" sortable>
              <template #body="{ data }">
                {{ formatDate(data.last_login) }}
              </template>
            </Column>
            <Column field="created_at" header="Created" sortable>
              <template #body="{ data }">
                {{ formatDate(data.created_at) }}
              </template>
            </Column>
            <Column header="Actions" class="w-32">
              <template #body="{ data }">
                <div class="flex space-x-2">
                  <Button 
                    @click="editUser(data)"
                    icon="pi pi-pencil" 
                    class="p-button-text p-button-sm"
                    v-tooltip="'Edit User'"
                  />
                  <Button 
                    @click="toggleUserStatus(data)"
                    :icon="data.status === 'active' ? 'pi pi-ban' : 'pi pi-check'" 
                    :class="data.status === 'active' ? 'p-button-text p-button-sm p-button-warning' : 'p-button-text p-button-sm p-button-success'"
                    :v-tooltip="data.status === 'active' ? 'Deactivate' : 'Activate'"
                  />
                  <Button 
                    @click="deleteUser(data)"
                    icon="pi pi-trash" 
                    class="p-button-text p-button-sm p-button-danger"
                    v-tooltip="'Delete User'"
                  />
                </div>
              </template>
            </Column>
          </DataTable>
        </div>
      </div>

      <!-- Roles Tab -->
      <div v-if="activeTab === 'roles'" class="space-y-6">
        <!-- Roles Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            v-for="role in roles" 
            :key="role.id"
            class="bg-white p-6 rounded-lg shadow"
          >
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold text-gray-900">{{ role.name }}</h3>
              <Tag 
                :value="`${role.users_count} users`" 
                severity="info"
              />
            </div>
            <p class="text-gray-600 mb-4">{{ role.description }}</p>
            
            <div class="space-y-2">
              <h4 class="text-sm font-medium text-gray-900">Permissions:</h4>
              <div class="flex flex-wrap gap-1">
                <Tag 
                  v-for="permission in role.permissions" 
                  :key="permission"
                  :value="permission" 
                  severity="secondary"
                  class="text-xs"
                />
              </div>
            </div>
            
            <div class="mt-4 flex space-x-2">
              <Button 
                @click="editRole(role)"
                label="Edit" 
                class="p-button-outlined p-button-sm flex-1"
              />
              <Button 
                @click="deleteRole(role)"
                icon="pi pi-trash" 
                class="p-button-outlined p-button-sm p-button-danger"
                :disabled="role.name === 'Super Admin'"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Activity Log Tab -->
      <div v-if="activeTab === 'activity'" class="space-y-6">
        <!-- Activity Filters -->
        <div class="bg-white p-4 rounded-lg shadow">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <Calendar 
                v-model="activityDateRange" 
                selectionMode="range" 
                :manualInput="false"
                placeholder="Select date range"
                class="w-full"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">User</label>
              <Dropdown 
                v-model="selectedActivityUser" 
                :options="users"
                optionLabel="name"
                optionValue="id"
                placeholder="All Users"
                class="w-full"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Action Type</label>
              <Dropdown 
                v-model="selectedActionType" 
                :options="actionTypes"
                optionLabel="label"
                optionValue="value"
                placeholder="All Actions"
                class="w-full"
              />
            </div>
          </div>
        </div>

        <!-- Activity Log Table -->
        <div class="bg-white rounded-lg shadow overflow-hidden">
          <DataTable 
            :value="filteredActivityLog" 
            :paginator="true" 
            :rows="20"
            class="p-datatable-sm"
            responsiveLayout="scroll"
          >
            <Column field="timestamp" header="Time" sortable class="w-40">
              <template #body="{ data }">
                {{ formatDateTime(data.timestamp) }}
              </template>
            </Column>
            <Column field="user" header="User" sortable></Column>
            <Column field="action" header="Action" sortable>
              <template #body="{ data }">
                <Tag 
                  :value="data.action" 
                  :severity="getActionSeverity(data.action)"
                />
              </template>
            </Column>
            <Column field="resource" header="Resource" sortable></Column>
            <Column field="details" header="Details"></Column>
            <Column field="ip_address" header="IP Address" class="w-32"></Column>
          </DataTable>
        </div>
      </div>
    </div>

    <!-- Add/Edit User Modal -->
    <Dialog 
      v-model:visible="showAddUserModal" 
      :modal="true" 
      :header="editingUser ? 'Edit User' : 'Add New User'"
      class="w-full max-w-md"
    >
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <InputText 
            v-model="userForm.name" 
            placeholder="Enter full name"
            class="w-full"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <InputText 
            v-model="userForm.email" 
            placeholder="Enter email address"
            class="w-full"
          />
        </div>
        <div v-if="!editingUser">
          <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <Password 
            v-model="userForm.password" 
            placeholder="Enter password"
            class="w-full"
            toggleMask
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <Dropdown 
            v-model="userForm.role_id" 
            :options="roles"
            optionLabel="name"
            optionValue="id"
            placeholder="Select role"
            class="w-full"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <Dropdown 
            v-model="userForm.status" 
            :options="statusOptions"
            optionLabel="label"
            optionValue="value"
            placeholder="Select status"
            class="w-full"
          />
        </div>
      </div>
      
      <template #footer>
        <div class="flex justify-end space-x-2">
          <Button 
            @click="showAddUserModal = false"
            label="Cancel" 
            class="p-button-text"
          />
          <Button 
            @click="saveUser"
            :label="editingUser ? 'Update User' : 'Create User'" 
            class="p-button-primary"
          />
        </div>
      </template>
    </Dialog>

    <!-- Role Management Modal -->
    <Dialog 
      v-model:visible="showRoleModal" 
      :modal="true" 
      header="Manage Roles"
      class="w-full max-w-2xl"
    >
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Role Name</label>
            <InputText 
              v-model="roleForm.name" 
              placeholder="Enter role name"
              class="w-full"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
            <InputText 
              v-model="roleForm.display_name" 
              placeholder="Enter display name"
              class="w-full"
            />
          </div>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <Textarea 
            v-model="roleForm.description" 
            placeholder="Role description"
            rows="3"
            class="w-full"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-3">Permissions</label>
          <div class="grid grid-cols-2 gap-4">
            <div 
              v-for="permission in availablePermissions" 
              :key="permission.value"
              class="flex items-center"
            >
              <Checkbox 
                v-model="roleForm.permissions" 
                :inputId="permission.value"
                :value="permission.value"
              />
              <label :for="permission.value" class="ml-2 text-sm">{{ permission.label }}</label>
            </div>
          </div>
        </div>
      </div>
      
      <template #footer>
        <div class="flex justify-end space-x-2">
          <Button 
            @click="showRoleModal = false"
            label="Cancel" 
            class="p-button-text"
          />
          <Button 
            @click="saveRole"
            label="Save Role" 
            class="p-button-primary"
          />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default'
})

// Reactive data
const activeTab = ref('users')
const showAddUserModal = ref(false)
const showRoleModal = ref(false)
const editingUser = ref(null)

// User management
const userSearch = ref('')
const selectedRole = ref(null)
const selectedStatus = ref(null)
const users = ref([])
const userStats = ref({
  total: 12,
  active: 10,
  admins: 3,
  online: 5
})

const userForm = ref({
  name: '',
  email: '',
  password: '',
  role_id: null,
  status: 'active'
})

// Role management
const roles = ref([
  {
    id: 1,
    name: 'Super Admin',
    display_name: 'Super Administrator',
    description: 'Full system access with all permissions',
    users_count: 2,
    permissions: ['manage_users', 'manage_roles', 'view_reports', 'manage_products', 'process_sales', 'manage_inventory', 'manage_accounting']
  },
  {
    id: 2,
    name: 'Manager',
    display_name: 'Store Manager',
    description: 'Store management with reporting access',
    users_count: 3,
    permissions: ['view_reports', 'manage_products', 'process_sales', 'manage_inventory']
  },
  {
    id: 3,
    name: 'Cashier',
    display_name: 'Cashier',
    description: 'Point of sale operations only',
    users_count: 7,
    permissions: ['process_sales', 'view_products']
  }
])

const roleForm = ref({
  name: '',
  display_name: '',
  description: '',
  permissions: []
})

// Activity log
const activityDateRange = ref(null)
const selectedActivityUser = ref(null)
const selectedActionType = ref(null)
const activityLog = ref([])

// Options
const statusOptions = [
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' }
]

const actionTypes = [
  { label: 'Login', value: 'login' },
  { label: 'Logout', value: 'logout' },
  { label: 'Create', value: 'create' },
  { label: 'Update', value: 'update' },
  { label: 'Delete', value: 'delete' },
  { label: 'View', value: 'view' }
]

const availablePermissions = [
  { label: 'Manage Users', value: 'manage_users' },
  { label: 'Manage Roles', value: 'manage_roles' },
  { label: 'View Reports', value: 'view_reports' },
  { label: 'Manage Products', value: 'manage_products' },
  { label: 'Process Sales', value: 'process_sales' },
  { label: 'Manage Inventory', value: 'manage_inventory' },
  { label: 'Manage Accounting', value: 'manage_accounting' },
  { label: 'Export Data', value: 'export_data' }
]

// Computed properties
const filteredUsers = computed(() => {
  let filtered = users.value
  
  if (userSearch.value) {
    const search = userSearch.value.toLowerCase()
    filtered = filtered.filter(user => 
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search)
    )
  }
  
  if (selectedRole.value) {
    filtered = filtered.filter(user => user.role_id === selectedRole.value)
  }
  
  if (selectedStatus.value) {
    filtered = filtered.filter(user => user.status === selectedStatus.value)
  }
  
  return filtered
})

const filteredActivityLog = computed(() => {
  let filtered = activityLog.value
  
  if (selectedActivityUser.value) {
    filtered = filtered.filter(log => log.user_id === selectedActivityUser.value)
  }
  
  if (selectedActionType.value) {
    filtered = filtered.filter(log => log.action === selectedActionType.value)
  }
  
  if (activityDateRange.value && activityDateRange.value.length === 2) {
    const [startDate, endDate] = activityDateRange.value
    filtered = filtered.filter(log => {
      const logDate = new Date(log.timestamp)
      return logDate >= startDate && logDate <= endDate
    })
  }
  
  return filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
})

// Methods
const clearUserFilters = () => {
  userSearch.value = ''
  selectedRole.value = null
  selectedStatus.value = null
}

const getRoleSeverity = (role) => {
  const severityMap = {
    'Super Admin': 'danger',
    'Manager': 'warning',
    'Cashier': 'info'
  }
  return severityMap[role] || 'secondary'
}

const getActionSeverity = (action) => {
  const severityMap = {
    login: 'success',
    logout: 'info',
    create: 'success',
    update: 'warning',
    delete: 'danger',
    view: 'secondary'
  }
  return severityMap[action] || 'secondary'
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString()
}

const formatDateTime = (date) => {
  return new Date(date).toLocaleString()
}

const editUser = (user) => {
  editingUser.value = user
  userForm.value = { ...user }
  showAddUserModal.value = true
}

const toggleUserStatus = (user) => {
  user.status = user.status === 'active' ? 'inactive' : 'active'
  // In real app, this would call API to update user status
}

const deleteUser = (user) => {
  if (confirm(`Are you sure you want to delete ${user.name}?`)) {
    const index = users.value.findIndex(u => u.id === user.id)
    if (index > -1) {
      users.value.splice(index, 1)
    }
    // In real app, this would call API to delete user
  }
}

const saveUser = () => {
  if (editingUser.value) {
    // Update existing user
    const index = users.value.findIndex(u => u.id === editingUser.value.id)
    if (index > -1) {
      users.value[index] = { ...userForm.value }
    }
  } else {
    // Create new user
    const newUser = {
      id: Date.now(),
      ...userForm.value,
      role: roles.value.find(r => r.id === userForm.value.role_id)?.name || 'Cashier',
      last_login: new Date().toISOString(),
      created_at: new Date().toISOString()
    }
    users.value.push(newUser)
  }
  
  showAddUserModal.value = false
  editingUser.value = null
  userForm.value = {
    name: '',
    email: '',
    password: '',
    role_id: null,
    status: 'active'
  }
  
  // In real app, this would call API to save user
}

const editRole = (role) => {
  roleForm.value = { ...role }
  showRoleModal.value = true
}

const deleteRole = (role) => {
  if (role.name === 'Super Admin') {
    alert('Cannot delete Super Admin role')
    return
  }
  
  if (confirm(`Are you sure you want to delete the ${role.name} role?`)) {
    const index = roles.value.findIndex(r => r.id === role.id)
    if (index > -1) {
      roles.value.splice(index, 1)
    }
    // In real app, this would call API to delete role
  }
}

const saveRole = () => {
  // In real app, this would call API to save role
  console.log('Saving role:', roleForm.value)
  showRoleModal.value = false
  roleForm.value = {
    name: '',
    display_name: '',
    description: '',
    permissions: []
  }
}

// Initialize sample data
onMounted(() => {
  users.value = [
    {
      id: 1,
      name: 'John Admin',
      email: 'admin@nelium.com',
      role: 'Super Admin',
      role_id: 1,
      status: 'active',
      last_login: '2024-01-20T10:30:00Z',
      created_at: '2024-01-01T00:00:00Z'
    },
    {
      id: 2,
      name: 'Jane Manager',
      email: 'manager@nelium.com',
      role: 'Manager',
      role_id: 2,
      status: 'active',
      last_login: '2024-01-20T09:15:00Z',
      created_at: '2024-01-05T00:00:00Z'
    },
    {
      id: 3,
      name: 'Bob Cashier',
      email: 'cashier@nelium.com',
      role: 'Cashier',
      role_id: 3,
      status: 'active',
      last_login: '2024-01-20T08:00:00Z',
      created_at: '2024-01-10T00:00:00Z'
    }
  ]
  
  activityLog.value = [
    {
      id: 1,
      user: 'John Admin',
      user_id: 1,
      action: 'login',
      resource: 'System',
      details: 'User logged in successfully',
      ip_address: '192.168.1.100',
      timestamp: '2024-01-20T10:30:00Z'
    },
    {
      id: 2,
      user: 'Jane Manager',
      user_id: 2,
      action: 'create',
      resource: 'Product',
      details: 'Created new product: Wireless Headphones',
      ip_address: '192.168.1.101',
      timestamp: '2024-01-20T09:45:00Z'
    },
    {
      id: 3,
      user: 'Bob Cashier',
      user_id: 3,
      action: 'create',
      resource: 'Sale',
      details: 'Processed sale TXN001 for $45.99',
      ip_address: '192.168.1.102',
      timestamp: '2024-01-20T08:30:00Z'
    }
  ]
})
</script>
