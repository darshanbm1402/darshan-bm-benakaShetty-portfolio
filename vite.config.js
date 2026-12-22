import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/darshan-bm-benakashetty-portfolio/',
  build: {
    outDir: 'docs',
  },
})