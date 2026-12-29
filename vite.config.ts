import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` — сборка в папку docs, её показывает GitHub Pages.
// `npm run build:single` — один HTML-файл, который открывается двойным кликом.
export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    base: './',
    plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile()] : [])],
    resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
    build: {
      outDir: single ? 'dist-single' : 'docs',
      assetsInlineLimit: single ? 100_000_000 : 4096,
    },
  }
})
