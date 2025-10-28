// vite.config.ts
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createRequire } from 'node:module'

// Permite "require" dentro de un módulo ESM/TS
const require = createRequire(import.meta.url)

export default defineConfig(({ command, mode }) => {
  const isDev = command === 'serve' || mode === 'development'

  const devPlugins: any[] = []
  if (isDev) {
    try {
      // Carga SOLO en dev; si no está instalado no rompe el build
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const VueDevTools = require('vite-plugin-vue-devtools').default
      devPlugins.push(VueDevTools())
    } catch (_) {
      // opcional: silencia si no está el paquete en dev
    }
  }

  return {
    plugins: [vue(), ...devPlugins],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    base: '/', // cambia si publicas bajo subruta
    define: { __VUE_PROD_DEVTOOLS__: false },
    server: { port: 5173, strictPort: true },
    preview: { port: 4173, strictPort: true },
    build: { outDir: 'dist', sourcemap: false },
  }
})