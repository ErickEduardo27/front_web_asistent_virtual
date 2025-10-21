/* import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/

/* const vueDevTools = require('vite-plugin-vue-devtools').default
const devPlugins = [vueDevTools()] */

/* export default defineConfig({
  plugins: [
    vue(),
    // ...devPlugins,
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  
})  */
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync, existsSync } from 'fs'
import { resolve } from 'path'

// 🔧 Plugin personalizado para copiar _redirects después del build
const copyRedirectsPlugin = () => {
  return {
    name: 'copy-redirects-plugin',
    buildEnd() {
      const src = resolve('public/_redirects')
      const dest = resolve('dist/_redirects')
      if (existsSync(src)) {
        copyFileSync(src, dest)
        console.log('✅ Archivo _redirects copiado correctamente a dist/')
      } else {
        console.warn('⚠️ Archivo _redirects no encontrado en /public')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    copyRedirectsPlugin(), // 👈 Agregado aquí
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})