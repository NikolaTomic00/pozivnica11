import { defineConfig } from 'vite'
import config from './rsvp.config.json' with { type: 'json' }
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: config.mode === 'demo' ? '/royalelegance/' : '/' + config.slug + '/',
  plugins: [react(), tailwindcss()],
})
