import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      name: 'decode-fs-path',
      enforce: 'pre',
      async resolveId(source, importer, options) {
        const cleanSource = source.includes('%') ? decodeURIComponent(source) : source
        const cleanImporter = importer && importer.includes('%') ? decodeURIComponent(importer) : importer
        if (cleanSource !== source || cleanImporter !== importer) {
          if (cleanImporter && cleanSource.startsWith('.')) {
            const candidate = path.resolve(path.dirname(cleanImporter), cleanSource)
            if (fs.existsSync(candidate)) return candidate
          }
          if (fs.existsSync(cleanSource)) return cleanSource
          return this.resolve(cleanSource, cleanImporter, { ...options, skipSelf: true })
        }
      },
      load(id) {
        if (id.includes('%')) {
          try {
            const decoded = decodeURIComponent(id)
            if (fs.existsSync(decoded)) return fs.readFileSync(decoded, 'utf8')
          } catch {}
        }
      },
    },
  ],
})
