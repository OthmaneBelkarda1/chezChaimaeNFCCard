/**
 * Regenerates the brand images from the config and the pastry drawings:
 *   public/favicon.svg, public/brand/og-image.jpg (link preview),
 *   public/brand/apple-touch-icon.png, public/brand/contact.jpg (photo of the vCard)
 *
 * Usage: npm run render:assets   (uses installed Chrome, or CHROME_PATH)
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
import business from '../src/config/business.ts'
import { ART_H, ART_W, HERO_ART, PASTRIES } from '../src/lib/pastries.ts'

const root = path.resolve(import.meta.dirname, '..')
const brand = path.join(root, 'public', 'brand')
const CHROME =
  process.env.CHROME_PATH ??
  ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => fs.existsSync(p))
if (!CHROME) throw new Error('Chrome not found: set CHROME_PATH')
fs.mkdirSync(brand, { recursive: true })

const { theme: t, logo, contact, company } = business
const font = (name, file) =>
  `@font-face{font-family:${name};font-weight:400 700;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root, 'node_modules', file)).toString('base64')}) format('woff2')}`
const fonts = font('Kaushan', '@fontsource/kaushan-script/files/kaushan-script-latin-400-normal.woff2') + font('Lora', '@fontsource-variable/lora/files/lora-latin-wght-normal.woff2')

// Gold hexagon and cookie on navy.
const icon = (rx) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${rx}" fill="${t.background}"/><path d="M18 8.200H46L60 32 46 55.800H18L4 32Z" fill="${t.primary}"/><g transform="translate(13 13) scale(.38)">${PASTRIES.cookies}</g></svg>\n`
fs.writeFileSync(path.join(root, 'public', 'favicon.svg'), icon(14))

const browser = await chromium.launch({ executablePath: CHROME })
const shot = async (width, height, html, file, options = {}) => {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.setContent(`<html><head><style>${fonts}body{margin:0}svg{display:block}</style></head><body>${html}</body></html>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(brand, file), ...options })
  console.log(`  ✓ ${file}`)
}
const jpeg = { type: 'jpeg', quality: 88 }

await Promise.all([
  shot(1200, 630, `<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:${t.background};color:${t.primary};text-align:center">
    <svg viewBox="0 0 ${ART_W} ${ART_H}" width="660" style="position:absolute;left:-50px;top:44px;overflow:visible">${HERO_ART}</svg>
    <div style="position:absolute;left:620px;width:530px;top:180px">
      <div style="display:inline-block;font:88px Kaushan;line-height:1.1;padding:0 6px 12px;border-bottom:4px solid">${logo.primary}</div>
      <div style="font:600 40px Lora;margin-top:14px">${logo.secondary}</div>
      <div style="font:500 32px Lora;margin-top:44px;color:${t.ink}">${contact.phoneDisplay}<br/>${company.eyebrow}</div>
    </div></div>`, 'og-image.jpg', jpeg),
  shot(180, 180, `<div style="width:180px">${icon(0)}</div>`, 'apple-touch-icon.png'),
  shot(400, 400, `<div style="width:400px">${icon(0)}</div>`, 'contact.jpg', jpeg),
])
await browser.close()
