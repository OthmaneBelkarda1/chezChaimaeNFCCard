import type { BusinessConfig } from '../config/types'

/**
 * Photos in hexagons, laid out like the printed card. SVG markup shared by the page, the
 * PDF card and scripts/render-assets.mjs. No browser API here.
 */
export const ART_W = 400
export const ART_H = 330

/** Flat-top hexagon, points left and right. */
const hex = (cx: number, cy: number, w: number) => {
  const h = w * 0.866
  return `M${cx - w / 4} ${cy - h / 2}H${cx + w / 4}L${cx + w / 2} ${cy}L${cx + w / 4} ${cy + h / 2}H${cx - w / 4}L${cx - w / 2} ${cy}Z`
}

/** A photo cut to the hexagon, with an optional coloured edge. */
const frame = (n: number, src: string, cx: number, cy: number, w: number, color: string, edge = 0) => {
  const inner = w - edge * 2
  const h = inner * 0.866
  return `<clipPath id="hx-clip-${n}"><path d="${hex(cx, cy, inner)}"/></clipPath><g class="hx hx-${n}">${
    edge ? `<path d="${hex(cx, cy, w)}" fill="${color}"/>` : ''
  }<image href="${src}" x="${cx - inner / 2}" y="${cy - h / 2}" width="${inner}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#hx-clip-${n})"/></g>`
}

/** `resolve` turns a public path into the URL to use (a data URI where files cannot be loaded). */
export const heroArt = ({ hero, theme }: BusinessConfig, resolve = (path: string) => path) =>
  frame(1, resolve(hero.main), 205, 140, 310, theme.primary) +
  frame(2, resolve(hero.front), 98, 242, 200, theme.primary, 6) +
  frame(3, resolve(hero.small), 330, 268, 116, theme.primary, 4)
