<template>
  <div class="min-h-screen bg-neutral-50 p-6">
    <div class="max-w-4xl mx-auto space-y-6">
      <!-- Profile Header -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex items-center space-x-6">
          <div class="h-24 w-24 rounded-full bg-primary-100 flex items-center justify-center">
            <User class="h-12 w-12 text-primary-600" />
          </div>
          <div>
            <h1 class="text-2xl font-bold text-neutral-900">{{ authStore.user?.nombre }}</h1>
            <p class="text-neutral-600">{{ authStore.user?.email }}</p>
            <p class="text-sm text-neutral-500 capitalize">{{ authStore.user?.perfiles[0].nombre }} Account</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Profile Settings -->
        <div class="lg:col-span-2 space-y-6">
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h2 class="text-lg font-semibold text-neutral-900 mb-4">Profile Information</h2>
            
            <form @submit.prevent="updateProfile" class="space-y-4">
              <BaseInput
                v-model="profile.name"
                label="Full Name"
                placeholder="Enter your full name"
                required
              />
              
              <BaseInput
                v-model="profile.email"
                type="email"
                label="Email Address"
                placeholder="Enter your email"
                required
              />
              
              <BaseInput
                v-model="profile.phone"
                type="tel"
                label="Phone Number"
                placeholder="Enter your phone number"
              />
              
              <div>
                <label class="block text-sm font-medium text-neutral-700 mb-1">Bio</label>
                <textarea
                  v-model="profile.bio"
                  rows="4"
                  class="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Tell us about yourself..."
                ></textarea>
              </div>
              
              <div class="flex justify-end">
                <BaseButton type="submit" variant="primary" :loading="isUpdating">
                  Update Profile
                </BaseButton>
              </div>
            </form>
          </div>

          <!-- Security Settings -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h2 class="text-lg font-semibold text-neutral-900 mb-4">Security Settings</h2>
            
            <form @submit.prevent="changePassword" class="space-y-4">
              <BaseInput
                v-model="security.currentPassword"
                type="password"
                label="Current Password"
                placeholder="Enter current password"
                required
              />
              
              <BaseInput
                v-model="security.newPassword"
                type="password"
                label="New Password"
                placeholder="Enter new password"
                required
              />
              
              <BaseInput
                v-model="security.confirmPassword"
                type="password"
                label="Confirm New Password"
                placeholder="Confirm new password"
                required
              />
              
              <div class="flex justify-end">
                <BaseButton type="submit" variant="warning" :loading="isChangingPassword">
                  Change Password
                </BaseButton>
              </div>
            </form>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Account Stats -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h3 class="text-lg font-semibold text-neutral-900 mb-4">Account Stats</h3>
            <div class="space-y-3">
              <div class="flex justify-between">
                <span class="text-sm text-neutral-600">Member since</span>
                <span class="text-sm font-medium text-neutral-900">Jan 2024</span>
              </div>
              <div class="flex justify-between">
                <span class="text-sm text-neutral-600">Last login</span>
                <span class="text-sm font-medium text-neutral-900">2 hours ago</span>
              </div>
              <div class="flex justify-between">
                <span class="text-sm text-neutral-600">Sessions</span>
                <span class="text-sm font-medium text-neutral-900">12 active</span>
              </div>
            </div>
          </div>

          <!-- Theme Preferences -->
          <div class="bg-white rounded-lg shadow-sm p-6">
            <h3 class="text-lg font-semibold text-neutral-900 mb-4">Preferences</h3>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-neutral-700 mb-2">Theme</label>
                <div class="space-y-2">
                  <label v-for="theme in themeOptions" :key="theme.value" class="flex items-center">
                    <input
                      v-model="selectedTheme"
                      :value="theme.value"
                      type="radio"
                      class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300"
                      @change="handleThemeChange"
                    >
                    <span class="ml-2 text-sm text-neutral-900">{{ theme.label }}</span>
                  </label>
                </div>
              </div>
              
              <div class="flex items-center justify-between">
                <span class="text-sm text-neutral-700">Email notifications</span>
                <input
                  v-model="preferences.emailNotifications"
                  type="checkbox"
                  class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                >
              </div>
              
              <div class="flex items-center justify-between">
                <span class="text-sm text-neutral-700">Marketing emails</span>
                <input
                  v-model="preferences.marketingEmails"
                  type="checkbox"
                  class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                >
              </div>
            </div>
          </div>

          <!-- Danger Zone -->
          <div class="bg-white rounded-lg shadow-sm p-6 border-l-4 border-error-500">
            <h3 class="text-lg font-semibold text-error-900 mb-4">Danger Zone</h3>
            <p class="text-sm text-neutral-600 mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <BaseButton variant="error" size="sm" :icon="Trash2">
              Delete Account
            </BaseButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { User, Trash2 } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'

const authStore = useAuthStore()
const themeStore = useThemeStore()

const isUpdating = ref(false)
const isChangingPassword = ref(false)

const profile = ref({
  name: authStore.user?.nombre || '',
  email: authStore.user?.email || '',
  phone: '+1 (555) 123-4567',
  bio: 'Software developer passionate about creating amazing user experiences.'
})

const security = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const preferences = ref({
  emailNotifications: true,
  marketingEmails: false
})

const selectedTheme = ref(themeStore.theme)

const themeOptions = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'System', value: 'system' }
]

const updateProfile = async () => {
  isUpdating.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Profile updated:', profile.value)
  } finally {
    isUpdating.value = false
  }
}

const changePassword = async () => {
  if (security.value.newPassword !== security.value.confirmPassword) {
    alert('Passwords do not match')
    return
  }
  
  isChangingPassword.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Password changed')
    security.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
  } finally {
    isChangingPassword.value = false
  }
}

const handleThemeChange = () => {
  themeStore.setTheme(selectedTheme.value as any)
}
</script>