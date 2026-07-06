import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// The app runs on a fixed port so Cypress and Auth0 callback URLs are stable.
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
