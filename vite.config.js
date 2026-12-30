import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile } from 'node:fs/promises'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'local-keepsake',
      configureServer(server) {
        server.middlewares.use('/keepsake.html', async (_req, res, next) => {
          try {
            const html = await readFile('dist/keepsake.html')
            res.setHeader('Content-Type', 'text/html;charset=utf-8')
            res.end(html)
          } catch (error) {
            next(error)
          }
        })
      },
    },
  ],
})
