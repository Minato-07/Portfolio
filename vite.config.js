import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { apps } from './src/data/apps.js'

// Link previews need the full site address. Vercel and Netlify provide it
// during the build; on any other host, set SITE_URL yourself.
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL, NETLIFY, URL: NETLIFY_URL } = process.env
const siteUrl = (
  SITE_URL ||
  (VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (NETLIFY && NETLIFY_URL) ||
  ''
).replace(/\/+$/, '')

// Installed copies of Glint read this file to find out about new versions.
const glint = apps.find((app) => app.name === 'Glint')

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%SITE_URL%', siteUrl) },
    },
    {
      name: 'glint-version',
      generateBundle() {
        if (!glint.downloads.length) return
        if (!/^\d+\.\d+\.\d+$/.test(glint.version)) throw new Error('Glint needs a version like 1.2.3 in src/data/apps.js')
        this.emitFile({ type: 'asset', fileName: 'assets/glint.json', source: JSON.stringify({ version: glint.version }) })
      },
    },
  ],
  server: { host: true },
})
