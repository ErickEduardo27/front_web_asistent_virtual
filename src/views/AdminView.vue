<template>
  <div class="min-h-screen bg-neutral-50 p-6">
    <div class="max-w-7xl mx-auto space-y-6">
      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-neutral-900">Admin Panel</h1>
            <p class="text-neutral-600 mt-1">Manage your application settings and users</p>
          </div>
          
          <BaseButton 
            @click="showUserModal = true"
            variant="primary"
            :icon="UserPlus"
          >
            Add User
          </BaseButton>
        </div>
      </div>

      <!-- Admin Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center">
            <Users class="h-8 w-8 text-primary-600" />
            <div class="ml-4">
              <p class="text-sm font-medium text-neutral-600">Total Users</p>
              <p class="text-2xl font-bold text-neutral-900">1,234</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center">
            <Shield class="h-8 w-8 text-success-600" />
            <div class="ml-4">
              <p class="text-sm font-medium text-neutral-600">Active Sessions</p>
              <p class="text-2xl font-bold text-neutral-900">456</p>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center">
            <Database class="h-8 w-8 text-warning-600" />
            <div class="ml-4">
              <p class="text-sm font-medium text-neutral-600">Database Size</p>
              <p class="text-2xl font-bold text-neutral-900">2.4 GB</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Users Table -->
      <div class="bg-white rounded-lg shadow-sm">
        <div class="px-6 py-4 border-b border-neutral-200">
          <h2 class="text-lg font-semibold text-neutral-900">Users Management</h2>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-neutral-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  User
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Role
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Status
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Last Active
                </th>
                <th class="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-neutral-200">
              <tr v-for="user in users" :key="user.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="h-10 w-10 flex-shrink-0">
                      <div class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <User class="h-5 w-5 text-primary-600" />
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-neutral-900">{{ user.name }}</div>
                      <div class="text-sm text-neutral-500">{{ user.email }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.role === 'admin' ? 'bg-error-100 text-error-800' : 'bg-neutral-100 text-neutral-800'
                  }`">
                    {{ user.role }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.status === 'active' ? 'bg-success-100 text-success-800' : 'bg-warning-100 text-warning-800'
                  }`">
                    {{ user.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                  {{ user.lastActive }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                  <BaseButton variant="ghost" size="sm" :icon="Edit">
                    Edit
                  </BaseButton>
                  <BaseButton variant="error" size="sm" :icon="Trash2">
                    Delete
                  </BaseButton>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Add User Modal -->
    <BaseModal v-model:open="showUserModal" title="Add New User" size="md">
      <form @submit.prevent="handleAddUser" class="space-y-4">
        <BaseInput
          v-model="newUser.name"
          label="Full Name"
          placeholder="Enter full name"
          required
        />
        
        <BaseInput
          v-model="newUser.email"
          type="email"
          label="Email"
          placeholder="Enter email address"
          required
        />
        
        <div>
          <label class="block text-sm font-medium text-neutral-700 mb-1">Role</label>
          <select v-model="newUser.role" class="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-primary-500 focus:border-primary-500">
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </form>
      
      <template #footer>
        <BaseButton @click="showUserModal = false" variant="ghost">
          Cancel
        </BaseButton>
        <BaseButton @click="handleAddUser" variant="primary">
          Add User
        </BaseButton>
      </template>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Users, Shield, Database, UserPlus, User, Edit, Trash2 } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseModal from '@/components/ui/BaseModal.vue'

const showUserModal = ref(false)

const newUser = ref({
  name: '',
  email: '',
  role: 'user'
})

const users = ref([
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    status: 'active',
    lastActive: '2 hours ago'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'user',
    status: 'active',
    lastActive: '1 day ago'
  },
  {
    id: 3,
    name: 'Bob Wilson',
    email: 'bob@example.com',
    role: 'user',
    status: 'inactive',
    lastActive: '1 week ago'
  }
])

const handleAddUser = () => {
  // Add user logic here
  console.log('Adding user:', newUser.value)
  showUserModal.value = false
  newUser.value = { name: '', email: '', role: 'user' }
}
</script>