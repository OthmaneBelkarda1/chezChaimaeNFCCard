import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import business from './src/config/business.ts'
import { buildVCard } from './src/lib/vcard.ts'

/**
 * Generates /contact.vcf from src/config/business.ts.
 * A real static file opens the native "Add contact" sheet reliably on iOS Safari.
 * The portrait (profile.photoJpeg) is embedded so it shows in the phone's contacts.
 */
function vcardPlugin(): Plugin {
  const photo = () => {
    const file = business.profile.photoJpeg
    if (!file) return undefined
    const abs = path.join(import.meta.dirname, 'public', file.replace(/^\//, ''))
    return fs.existsSync(abs) ? fs.readFileSync(abs).toString('base64') : undefined
  }
  const source = () => buildVCard(business, photo())
  return {
    name: 'popcard-vcard',
    configureServer(server) {
      server.middlewares.use('/contact.vcf', (_req, res) => {
        res.setHeader('Content-Type', 'text/vcard; charset=utf-8')
        res.end(source())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'contact.vcf', source: source() })
    },
  }
}

/** Injects SEO / theme values from the config into index.html. */
function htmlConfigPlugin(): Plugin {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  // Social crawlers need absolute URLs: canonical URL, else Vercel's production domain.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const origin = (business.share.canonicalUrl || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '')
  // Client palette, over the design tokens of index.css.
  const t = business.theme
  const vars = Object.entries({
    '--color-cream': t.background, '--color-blush': t.soft, '--color-berry': t.primary, '--color-berry-dark': t.primaryDark,
    '--color-rose': t.rose, '--color-plum': t.ink, '--color-surface': t.surface, '--color-on-primary': t.onPrimary,
    '--color-muted': t.muted, '--color-line': t.line, '--color-gold': t.gold, 'color-scheme': t.scheme,
  }).flatMap(([name, value]) => (value ? [`${name}: ${value};`] : [])).join(' ')
  return {
    name: 'popcard-html',
    transformIndexHtml(html) {
      return html
        .replace(/%OG_IMAGE%/g, `${origin}/brand/og-image.jpg`)
        .replace(/%CANONICAL%/g, origin ? `<link rel="canonical" href="${origin}/" />\n    <meta property="og:url" content="${origin}/" />` : '')
        .replace(/%SEO_TITLE%/g, esc(business.seo.title))
        .replace(/%SEO_DESCRIPTION%/g, esc(business.seo.description))
        .replace(/%THEME_BG%/g, business.theme.background)
        .replace(/%THEME_VARS%/g, vars)
        .replace(/%THEME_INK%/g, business.theme.ink)
        .replace(/%COLOR_SCHEME%/g, business.theme.scheme ?? 'light')
        .replace(/%HERO_PHOTO%/g, business.hero.main)
        .replace(/%COMPANY%/g, esc(business.company.name))
    },
  }
}

/** Writes the page's HTML into index.html at build time: the card is readable before any JavaScript arrives. */
function prerenderPlugin(): Plugin {
  return {
    name: 'popcard-prerender',
    apply: 'build',
    async transformIndexHtml(html) {
      const outDir = path.join(import.meta.dirname, 'node_modules/.tmp/prerender')
      await build({
        configFile: false,
        logLevel: 'error',
        plugins: [react()],
        build: { ssr: 'src/prerender.tsx', outDir, emptyOutDir: true, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'prerender.mjs' } } },
      })
      const { render } = (await import(`${pathToFileURL(path.join(outDir, 'prerender.mjs')).href}?t=${Date.now()}`)) as { render: () => string }
      return html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), vcardPlugin(), htmlConfigPlugin(), prerenderPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 2048,
  },
})
