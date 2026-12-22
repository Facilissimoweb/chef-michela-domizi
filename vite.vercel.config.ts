import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Build del solo sito statico per Vercel. Il plugin Cloudflare e il Worker non
// servono qui: la rotta /api/contact gira come funzione serverless in
// api/contact.ts. L'output va in dist/client.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist/client', emptyOutDir: true },
})
