import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
   build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        popup: "popup/index.html",
        background: "background.ts",
        content: "content/autofill.ts"
      },
      output: {
        entryFileNames: "[name].js"
      }
    }
  }
})
