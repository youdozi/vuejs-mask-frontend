import { defineConfig } from 'vite'
import legacy from '@vitejs/plugin-legacy'
import vue from '@vitejs/plugin-vue2'
import autoprefixer from 'autoprefixer'

export default defineConfig({
  plugins: [vue(), legacy()],
  css: {
    postcss: {
      plugins: [autoprefixer()]
    }
  },
  build: {
    sourcemap: true
  }
})
