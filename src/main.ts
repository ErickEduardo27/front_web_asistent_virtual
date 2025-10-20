import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/auth'

// CSS imports
/* import './assets/tailwind.css' */
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@/styles/theme.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@/assets/tailwind.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Initialize authentication state
const authStore = useAuthStore()
authStore.checkAuth()

app.mount('#app')