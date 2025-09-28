import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  define: {
    // Enable demo mode when building with --mode demo
    __DEMO_MODE__: mode === 'demo',
  },
  server: {
    port: 5173,
    host: true,
  },
}))