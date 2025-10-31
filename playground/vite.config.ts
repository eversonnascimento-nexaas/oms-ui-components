import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'oms-ui-components/styles.css': path.resolve(__dirname, '../dist/index.css'),
      'oms-ui-components': path.resolve(__dirname, '../dist/index.js'),
    },
  },
})
