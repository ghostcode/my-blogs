import type { Plugin } from 'vite'
import fs from 'fs'
import path from 'path'

// 1x1 pixel transparent PNG placeholder
const EMPTY_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='

function missingImagePlugin(): Plugin {
  return {
    name: 'missing-image-plugin',
    enforce: 'pre',

    async resolveId(source, importer, options) {
      // Only handle relative imports from .md files (image references in markdown)
      if (!importer || !importer.endsWith('.md')) return null
      if (!source.startsWith('.') && !source.startsWith('/')) return null

      // Skip known non-image imports
      if (source.match(/\.(js|ts|jsx|tsx|vue|css|scss|less|json|md)(\?.*)?$/i)) return null

      const resolvedPath = path.resolve(path.dirname(importer), source)

      // If file exists, let Vite handle it normally
      if (fs.existsSync(resolvedPath)) return null

      // Return virtual module for missing image
      const virtualId = `\0missing-image:${resolvedPath}`
      return virtualId
    },

    load(id) {
      if (id.startsWith('\0missing-image:')) {
        return `export default "data:image/png;base64,${EMPTY_PNG_BASE64}"`
      }
      return null
    }
  }
}

export default missingImagePlugin
