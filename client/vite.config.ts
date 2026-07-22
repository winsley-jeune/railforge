import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Map the package name to the domain source. Vite transpiles the .ts for us.
      '@railforge/domain': fileURLToPath(new URL('../domain/src/index.ts', import.meta.url)),
    },
  },
  server: {
    // Allow Vite to read files ABOVE the client dir (../domain lives outside client/).
    fs: { allow: ['..'] },
  },
})