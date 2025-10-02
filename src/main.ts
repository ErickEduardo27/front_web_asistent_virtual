/* import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import VueApexCharts from 'vue3-apexcharts'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(VueApexCharts)

app.mount('#app') */

// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/tailwind.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css'
// Importa tu build con variables
/* import '@/styles/custom.scss' */

import '@/styles/theme.css'
// Si usas JS de bootstrap (modal, dropdown, etc.):
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
/* createApp(App).use(router).mount('#app') */
// src/main.ts
/* import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
 */
// CSS & JS de Bootstrap
/* import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap' */

// (opcional) íconos de Bootstrap
/* import 'bootstrap-icons/font/bootstrap-icons.css' */

createApp(App).use(router).mount('#app')