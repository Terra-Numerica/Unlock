import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { load as loadYaml } from 'js-yaml'
import { readFileSync } from 'node:fs'

// Version of the application (kept in sync with the root package.json by `npm version`)
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))

// Lets the game import its card metadata (assets-src/cards/cards.yml) as a plain object
const yamlPlugin = () => ({
  name: 'yaml-import',
  transform(code, id) {
    if (!id.endsWith('.yml') && !id.endsWith('.yaml')) return null
    return { code: `export default ${JSON.stringify(loadYaml(code))}`, map: null }
  },
})

const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [react(), yamlPlugin()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/socket.io': {
        target: 'http://localhost:3001',
        ws: true,
      },
    },
  },
  test: {
    environment: 'node',
  },
})
