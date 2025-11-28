import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor code into separate chunks for better caching
          'react-vendor': ['react', 'react-dom'],
          'bootstrap-vendor': ['react-bootstrap', 'bootstrap'],
          'router-vendor': ['react-router-dom', 'react-router-bootstrap'],
          'icons-vendor': ['@fortawesome/react-fontawesome', '@fortawesome/free-solid-svg-icons'],
          'utils-vendor': ['axios'],
        },
      },
    },
    // Enable minification for production
    minify: 'terser',
    // Generate source maps for debugging in production
    sourcemap: true,
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'axios'],
  },
  // Development server configuration
  server: {
    port: 5173,
    open: true,
    cors: true,
  },
  // Preview server configuration
  preview: {
    port: 4173,
    open: true,
  },
})
