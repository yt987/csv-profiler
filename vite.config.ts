import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  base: '/csv-profiler/',
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
})
