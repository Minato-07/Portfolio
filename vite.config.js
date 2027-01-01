import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need the full site address. Vercel and Netlify provide it
// during the build; on any other host, set SITE_URL yourself.
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL, NETLIFY, URL: NETLIFY_URL } = process.env
const siteUrl = (
  SITE_URL ||
  (VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (NETLIFY && NETLIFY_URL) ||
  ''
).replace(/\/+$/, '')

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%SITE_URL%', siteUrl) },
    },
  ],
  server: { host: true },
})
