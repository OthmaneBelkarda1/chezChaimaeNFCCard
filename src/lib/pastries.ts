/**
 * The pastry drawings, as SVG markup: shared by the page, the PDF card and
 * scripts/render-assets.mjs. No browser API and no import here.
 * Each pastry is drawn in a 100 × 100 box.
 */
export type PastryId = 'cookies' | 'donuts' | 'gateaux' | 'tartes' | 'pots' | 'pizzas' | 'sales'

const chip = (x: number, y: number, r = 0, s = 1) =>
  `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-5 1C-5-4 0-5 3-3.500S6 3 2 4.500-5 5-5 1Z" fill="#4A2618"/><path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-2.500-1.500Q0-3 2-1.800" stroke="#8A5236" stroke-width="1.300" stroke-linecap="round" fill="none"/>`

const cookies = `
<path d="M50 11C63 9 74 16 81 26S92 48 87 61 74 85 60 88 31 90 21 79 8 57 11 43 23 16 35 13 44 12 50 11Z" fill="#A9652B"/>
<path d="M50 9C63 7 74 14 81 24S91 45 86 57 73 81 59 84 31 86 21 75 9 54 12 40 24 14 35 11 44 10 50 9Z" fill="#DDA057"/>
<path d="M24 36C28 24 38 17 50 17" stroke="#F2C687" stroke-width="4" stroke-linecap="round" fill="none"/>
${chip(38, 32, 20, 1.2)}${chip(62, 27, -30, 1.1)}${chip(72, 47, 60, 1.25)}${chip(49, 50, 10, 1.4)}${chip(27, 55, -20, 1.1)}${chip(42, 71, 40, 1.15)}${chip(64, 67, -10, 1.3)}`

const sprinkle = (x: number, y: number, r: number, c: string) =>
  `<rect x="${x - 4}" y="${y - 1.4}" width="8" height="2.800" rx="1.400" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`
const donuts = `
<path fill-rule="evenodd" d="M50 11a40 40 0 1 0 0 80a40 40 0 1 0 0-80ZM50 39a12 12 0 1 1 0 24a12 12 0 1 1 0-24Z" fill="#C98841"/>
<path fill-rule="evenodd" d="M50 11C70 10 87 25 87 45 88 55 81 57 79 65 76 74 67 70 60 77 53 83 47 76 39 78 30 80 28 71 21 67 13 62 13 54 13 46 14 26 30 12 50 11ZM50 36a14 14 0 1 0 0 28a14 14 0 1 0 0-28Z" fill="#F08FA6"/>
<path d="M23 40C26 28 36 20 48 19" stroke="#FBC3CF" stroke-width="4" stroke-linecap="round" fill="none"/>
${sprinkle(64, 25, 30, '#FFF3DC')}${sprinkle(76, 41, 80, '#F5AE2E')}${sprinkle(70, 58, -40, '#6B3A26')}${sprinkle(54, 70, 15, '#F5AE2E')}${sprinkle(35, 68, -30, '#FFF3DC')}${sprinkle(25, 53, 70, '#6B3A26')}${sprinkle(39, 30, -35, '#6B3A26')}`

/** Layers of the cake, seen on its two cut sides. */
const layer = (a: number, b: number, left: string, right: string) =>
  `<path d="M7 ${39 + a}L42 ${54 + a}V${54 + b}L7 ${39 + b}Z" fill="${left}"/><path d="M42 ${54 + a}L94 ${35 + a}V${35 + b}L42 ${54 + b}Z" fill="${right}"/>`
const curl = (x: number, y: number, r: number, c: string) =>
  `<path transform="translate(${x} ${y}) rotate(${r})" d="M-5 0Q0-4.500 5 0" stroke="${c}" stroke-width="3.400" stroke-linecap="round" fill="none"/>`
const gateaux = `
${layer(0, 8, '#E9D9BE', '#FFF6E6')}${layer(8, 15, '#B97B42', '#D79C5D')}${layer(15, 17, '#5A2E1C', '#6F3B25')}${layer(17, 25, '#E9D9BE', '#FFF6E6')}${layer(25, 32, '#B97B42', '#D79C5D')}
<path d="M7 39L58 21 94 35 42 54Z" fill="#6B3322"/>
<path d="M7 39L58 21 94 35" stroke="#8C4A33" stroke-width="1.500" stroke-linejoin="round" fill="none"/>
${curl(46, 38, -20, '#FFF3DC')}${curl(56, 33, 35, '#3A1A10')}${curl(60, 40, -10, '#FFF3DC')}${curl(50, 44, 60, '#3A1A10')}${curl(40, 42, 15, '#C98B5C')}${curl(66, 34, -40, '#C98B5C')}`

const scallops = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2
  return `<circle cx="${(50 + 36 * Math.cos(a)).toFixed(1)}" cy="${(50 + 36 * Math.sin(a)).toFixed(1)}" r="7" fill="#C98841"/>`
}).join('')
const berry = (a: number, d: number) =>
  `<g transform="rotate(${a} 50 50) translate(50 ${50 - d})"><path d="M0-11C6-11 9-6 8-1S3 9 0 10-7 4-8-1-6-11 0-11Z" fill="#D8354A"/><path d="M0-6C3-6 4-3 4 0S2 5 0 6-4 3-4 0-3-6 0-6Z" fill="#F58A92"/></g>`
const tartes = `${scallops}<circle cx="50" cy="50" r="36" fill="#E0A55A"/><circle cx="50" cy="50" r="31" fill="#FFE9B0"/>
${[0, 60, 120, 180, 240, 300].map((a) => berry(a, 18)).join('')}<circle cx="50" cy="50" r="5.500" fill="#3E4C8F"/><circle cx="48.500" cy="48.500" r="1.600" fill="#9AA6DE"/>`

const pots = `
<path d="M24 36C24 17 36 9 50 9S76 17 76 36Z" fill="#FFFFFF" fill-opacity=".22"/>
<path d="M33 34C33 23 41 19 50 19S67 23 67 34Z" fill="#FFF6E6"/><path d="M44 21L50 13 56 21Z" fill="#6B3322"/>
<path d="M32 25C34 18 39 14 45 13" stroke="#fff" stroke-opacity=".7" stroke-width="2.500" stroke-linecap="round" fill="none"/>
<path d="M24 38H76L74 51H26Z" fill="#6B3322"/><path d="M26 51H74L72.500 62H27.500Z" fill="#FFF6E6"/><path d="M27.500 62H72.500L71 74H29Z" fill="#D79C5D"/><path d="M29 74H71L69.600 85Q69 90 64 90H36Q31 90 30.400 85Z" fill="#6B3322"/>
<rect x="20" y="33" width="60" height="6.500" rx="3.200" fill="#F3EDE2"/><path d="M33 46L36 80" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>`

const olive = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="5" fill="#2F2A3A"/><circle cx="${x}" cy="${y}" r="2" fill="#E2522F"/>`
const pizzas = `
<circle cx="50" cy="51" r="40" fill="#B8742F"/><circle cx="50" cy="49" r="40" fill="#E0A55A"/><circle cx="50" cy="49" r="33" fill="#D9472B"/>
<path d="M50 19C61 17 73 25 77 36S82 55 74 64 60 80 48 78 27 75 22 63 17 41 26 31 40 21 50 19Z" fill="#FFD25E"/>
<path d="M33 38C39 33 46 34 49 39S41 49 36 47 29 42 33 38ZM58 55C64 51 71 55 69 61S58 68 55 64 54 58 58 55Z" fill="#FFE9A6"/>
<circle cx="62" cy="36" r="8" fill="#D9472B"/><circle cx="60" cy="34" r="2" fill="#F08A6C"/><circle cx="40" cy="62" r="8" fill="#D9472B"/><circle cx="38" cy="60" r="2" fill="#F08A6C"/>
${olive(45, 28)}${olive(71, 48)}${olive(28, 50)}${olive(56, 70)}
<path d="M48 47Q54 42 59 47 54 52 48 47Z" fill="#4C9A4A"/><path d="M29 34Q34 28 38 32 35 38 29 34Z" fill="#4C9A4A"/>`

const sales = `
<path d="M12 44L22 80Q23 84 28 84H72Q77 84 78 80L88 44Z" fill="#C98841"/>
${[24, 35, 46, 57, 68, 79].map((x) => `<path d="M${x - 1} 47L${50 + (x - 50) * 0.8} 82" stroke="#9E6227" stroke-width="3" stroke-linecap="round"/>`).join('')}
<ellipse cx="50" cy="43" rx="41" ry="18" fill="#E0A55A"/><ellipse cx="50" cy="42" rx="34" ry="13.500" fill="#FFD977"/>
<path d="M28 42Q33 35 40 39 35 46 28 42Z" fill="#4C9A4A"/><path d="M60 47Q66 41 72 45 67 51 60 47Z" fill="#4C9A4A"/>
<circle cx="50" cy="37" r="5" fill="#D9472B"/><circle cx="46" cy="48" r="4" fill="#E98A7A"/><circle cx="67" cy="37" r="4.200" fill="#E98A7A"/>
<path d="M33 25Q29 19 33 14M50 21Q46 15 50 10M67 25Q63 19 67 14" stroke="#F5AE2E" stroke-width="3" stroke-linecap="round" fill="none"/>`

export const PASTRIES: Record<PastryId, string> = { cookies, donuts, gateaux, tartes, pots, pizzas, sales }

/** Flat-top hexagon, points left and right like the photo frames of the printed card. */
const hex = (cx: number, cy: number, w: number) => {
  const h = w * 0.866
  return `M${cx - w / 4} ${cy - h / 2}H${cx + w / 4}L${cx + w / 2} ${cy}L${cx + w / 4} ${cy + h / 2}H${cx - w / 4}L${cx - w / 2} ${cy}Z`
}

/** One cookie of the stack, seen from the side. */
const side = (x: number, y: number, flip: number) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">
<path d="M-50 4C-52-9-30-15 0-15S52-9 50 4 28 15 0 15-49 14-50 4Z" fill="#A9652B"/><path d="M-50 1C-52-10-30-17 0-17S52-10 50 1 28 9 0 9-49 10-50 1Z" fill="#DDA057"/>
<path d="M-36-7Q-20-13-2-13" stroke="#F2C687" stroke-width="3" stroke-linecap="round" fill="none"/>${chip(-24, 1, 0, 1.1)}${chip(6, -5, 25, 1)}${chip(31, 1, -20, 1.1)}</g>`

export const ART_W = 400
export const ART_H = 330
/** Head of the card, after the printed one: a big cake in its hexagon, the stack of cookies in front. */
export const HERO_ART = `
<defs><clipPath id="hx-a"><path d="${hex(205, 140, 310)}"/></clipPath></defs>
<g class="hx hx-1"><path d="${hex(205, 140, 310)}" fill="#5B3528"/><g clip-path="url(#hx-a)"><path d="M0 190L400 120V330H0Z" fill="#472519"/><ellipse cx="225" cy="222" rx="140" ry="20" fill="#2C140D" opacity=".55"/><g transform="translate(88 0) scale(2.500)">${gateaux}</g></g></g>
<g class="hx hx-2"><path d="${hex(98, 242, 200)}" fill="#F5AE2E"/><path d="${hex(98, 242, 186)}" fill="#343B52"/><ellipse cx="98" cy="306" rx="50" ry="7" fill="#1B1F2D"/>${side(100, 291, 1)}${side(94, 264, -1)}${side(101, 237, 1)}${side(96, 210, -1)}</g>
<g class="hx hx-3"><path d="${hex(338, 268, 92)}" fill="#F5AE2E"/><g transform="translate(309 239) scale(.58)">${pizzas}</g></g>`
