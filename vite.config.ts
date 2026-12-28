import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'
import { chat } from './api/chat.js'

export default defineConfig({
  plugins: [react(), imagetools(), {
    name: 'local-portfolio-chat',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res) => chat(req, res, true))
    },
  }],
  define: {
    'import.meta.env.NSTUDIO_PREVIEW': JSON.stringify(process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_GIT_COMMIT_REF === 'v1'),
  },
})
