/**
 * Draws the README as SVG, styled after eriklarson.dev: the stat row, the stack
 * strip, and the buttons. A README can't carry CSS or scripts, so an image is the
 * only way to get the site's type and buttons onto the profile, and the only way
 * to make a row of boxes keep a set width: GitHub sizes a table to its text.
 *
 *   node scripts/build-assets.mjs
 *
 * Each file carries both themes and switches on prefers-color-scheme inside
 * itself, so it follows the system's color mode wherever it's shown. <picture>
 * can't do that here: GitHub wraps each image in a link, and a browser only
 * reads a <picture>'s sources when the <img> is its direct child.
 *
 * Geist and Geist Mono are embedded in each file that sets text, since an SVG
 * shown as an image can't load a font from anywhere else. Brand marks are
 * fetched at build time and drawn in one color, like the site's social rail.
 */
import { mkdir, writeFile } from 'node:fs/promises'

const OUT = new URL('../assets/', import.meta.url)

const SITE_BUTTON = { slug: 'website', label: 'eriklarson.dev' }

// Brand marks from Simple Icons (CC0), the same ones the site's social rail uses.
const ICON_BUTTONS = [
  {
    slug: 'x',
    title: 'X',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z'
  },
  {
    slug: 'linkedin',
    title: 'LinkedIn',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
  },
  {
    slug: 'medium',
    title: 'Medium',
    path: 'M4.21 0A4.201 4.201 0 0 0 0 4.21v15.58A4.201 4.201 0 0 0 4.21 24h15.58A4.201 4.201 0 0 0 24 19.79v-1.093c-.137.013-.278.02-.422.02-2.577 0-4.027-2.146-4.09-4.832a7.592 7.592 0 0 1 .022-.708c.093-1.186.475-2.241 1.105-3.022a3.885 3.885 0 0 1 1.395-1.1c.468-.237 1.127-.367 1.664-.367h.023c.101 0 .202.004.303.01V4.211A4.201 4.201 0 0 0 19.79 0Zm.198 5.583h4.165l3.588 8.435 3.59-8.435h3.864v.146l-.019.004c-.705.16-1.063.397-1.063 1.254h-.003l.003 10.274c.06.676.424.885 1.063 1.03l.02.004v.145h-4.923v-.145l.019-.005c.639-.144.994-.353 1.054-1.03V7.267l-4.745 11.15h-.261L6.15 7.569v9.445c0 .857.358 1.094 1.063 1.253l.02.004v.147H4.405v-.147l.019-.004c.705-.16 1.065-.397 1.065-1.253V6.987c0-.857-.358-1.094-1.064-1.254l-.018-.004zm19.25 3.668c-1.086.023-1.733 1.323-1.813 3.124H24V9.298a1.378 1.378 0 0 0-.342-.047Zm-1.862 3.632c-.1 1.756.86 3.239 2.204 3.634v-3.634z'
  }
]

// The stat row, in the order the site's home page gives it.
const STATS = [
  { label: 'experience', lines: ['13 years'] },
  { label: 'currently', lines: ['Lead engineer', 'at VERA'] },
  { label: 'focus', lines: ['Product engineering', '& cloud infrastructure'] },
  { label: 'based in', lines: ['Orlando, Florida'] }
]

// The stack strip. Marks come from Simple Icons (CC0) where it has them; Amazon
// and Microsoft had theirs taken out of it, so AWS, Azure and C# come from
// Devicon (MIT) instead. Both are pinned so a rebuild draws the same marks.
const simpleIcon = slug => `https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/${slug}.svg`
const devicon = path => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/${path}.svg`
const STACK = [
  ['TypeScript', simpleIcon('typescript')],
  ['React', simpleIcon('react')],
  ['Next.js', simpleIcon('nextdotjs')],
  ['Vue', simpleIcon('vuedotjs')],
  ['Nuxt', simpleIcon('nuxt')],
  ['Tailwind CSS', simpleIcon('tailwindcss')],
  ['Node.js', simpleIcon('nodedotjs')],
  ['Express', simpleIcon('express')],
  ['NestJS', simpleIcon('nestjs')],
  ['Python', simpleIcon('python')],
  ['FastAPI', simpleIcon('fastapi')],
  ['PHP', simpleIcon('php')],
  ['WordPress', simpleIcon('wordpress')],
  ['PostgreSQL', simpleIcon('postgresql')],
  ['MongoDB', simpleIcon('mongodb')],
  ['Redis', simpleIcon('redis')],
  ['AWS', devicon('amazonwebservices/amazonwebservices-plain-wordmark')],
  ['Azure', devicon('azure/azure-plain')],
  ['Terraform', simpleIcon('terraform')],
  ['Docker', simpleIcon('docker')],
  ['GitHub Actions', simpleIcon('githubactions')],
  ['C#', devicon('csharp/csharp-plain')],
  ['.NET', simpleIcon('dotnet')],
  ['Unity', simpleIcon('unity')]
]

// The stat row and the stack strip are laid on one grid of square tiles, twelve
// across, so they come out the same width and a stat cell's edges fall on the
// stack's. The extra pixel is the closing border.
const TILE = 60
const COLUMNS = 12
const GRID_WIDTH = TILE * COLUMNS + 1

// The site's tokens (src/styles.css), less the ones nothing here draws with.
const THEMES = {
  light: {
    background: '#ffffff',
    foreground: '#171717',
    mutedForeground: '#404040',
    primary: '#0a0a0a',
    primaryForeground: '#ffffff',
    input: '#d4d4d4'
  },
  dark: {
    background: '#0a0a0a',
    foreground: '#e8e8e8',
    mutedForeground: '#bababa',
    primary: '#ffffff',
    primaryForeground: '#0a0a0a',
    input: '#3a3a3a'
  }
}

// The site's "normal" weight, one step lighter than the usual 400.
const WEIGHT_NORMAL = 300

// Geist Mono's advance is 600 units to the em, so a line's width can be worked
// out here rather than measured in a browser.
const MONO_ADVANCE = 0.6

// Sentence case wants less air between letters than the site's uppercase labels.
const TRACKING = 0.04

async function get(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
  return res
}

const woff2 = async url => Buffer.from(await (await get(url)).arrayBuffer()).toString('base64')

// Pinned to the version the site builds with.
const FONTS = {
  'Geist Mono': await woff2(
    'https://cdn.jsdelivr.net/npm/@fontsource-variable/geist-mono@5.3.0/files/geist-mono-latin-wght-normal.woff2'
  ),
  Geist: await woff2(
    'https://cdn.jsdelivr.net/npm/@fontsource-variable/geist@5.3.0/files/geist-latin-wght-normal.woff2'
  )
}

/** A brand mark: its one path, and the side of the square it's drawn in. */
async function brandMark(url) {
  const text = await (await get(url)).text()
  const box = text.match(/viewBox="0 0 (\d+) \1"/)
  const paths = [...text.matchAll(/<path[^>]* d="([^"]+)"/g)].map(match => match[1])
  if (!box || paths.length !== 1) throw new Error(`${url}: expected one path in a square viewBox`)
  return { side: Number(box[1]), path: paths[0] }
}

const marks = await Promise.all(STACK.map(([, url]) => brandMark(url)))

const escape = text =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * A class per token for fill (.f-name) and stroke (.s-name), light by default
 * and dark when the system asks for it, plus the named fonts.
 */
function themeStyle({ fonts = [] } = {}) {
  const rules = tokens =>
    Object.entries(tokens)
      .map(([name, color]) => `.f-${name}{fill:${color}}.s-${name}{stroke:${color}}`)
      .join('')
  const faces = fonts
    .map(
      name =>
        `@font-face{font-family:'${name}';src:url(data:font/woff2;base64,${FONTS[name]}) format('woff2');font-weight:100 900}`
    )
    .join('')
  return `<style>${faces}${rules(THEMES.light)}@media (prefers-color-scheme:dark){${rules(THEMES.dark)}}</style>`
}

function svg({ width, height, title, body }) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(title)}">`,
    `<title>${escape(title)}</title>`,
    body,
    '</svg>\n'
  ].join('')
}

/**
 * The dividers inside a band of cells whose top edge is `top` pixels down, each
 * line on a whole pixel. The outline is drawn once, around the whole panel.
 */
function dividers({ top, columns, rows, cellWidth, cellHeight }) {
  const bottom = top + rows * cellHeight + 1
  const lines = []
  for (let c = 1; c < columns; c++) {
    const x = c * cellWidth + 0.5
    lines.push(`<line x1="${x}" y1="${top}" x2="${x}" y2="${bottom}" class="s-input"/>`)
  }
  for (let r = 1; r < rows; r++) {
    const y = top + r * cellHeight + 0.5
    lines.push(`<line x1="0" y1="${y}" x2="${GRID_WIDTH}" y2="${y}" class="s-input"/>`)
  }
  return lines.join('')
}

/** The site's primary button: solid ink, square, with the icon in a divided cell. */
function siteButton({ label }) {
  const height = 44
  const size = 12
  // Leaves out the tracking after the last letter.
  const labelWidth = label.length * size * MONO_ADVANCE + (label.length - 1) * size * TRACKING
  const divider = 20 + labelWidth + 20
  const width = divider + 14 + 16 + 14

  return svg({
    width,
    height,
    title: label,
    body: [
      themeStyle({ fonts: ['Geist Mono'] }),
      `<rect width="${width}" height="${height}" class="f-primary"/>`,
      `<text x="20" y="${height / 2 + 4.2}" class="f-primaryForeground" font-family="'Geist Mono'" font-size="${size}" font-weight="${WEIGHT_NORMAL}" letter-spacing="${TRACKING * size}">${escape(label)}</text>`,
      `<line x1="${divider + 0.5}" y1="0" x2="${divider + 0.5}" y2="${height}" class="s-primaryForeground" stroke-opacity="0.25"/>`,
      // The site's up-right arrow for links that leave it, drawn 16px square.
      `<g transform="translate(${divider + 14} ${height / 2 - 8}) scale(${16 / 24})" class="s-primaryForeground" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></g>`
    ].join('')
  })
}

/** The site's outline button, cut down to a square around a brand mark. */
function iconButton({ title, path }) {
  const size = 44
  const icon = 18
  const offset = (size - icon) / 2

  return svg({
    width: size,
    height: size,
    title,
    body: [
      themeStyle(),
      `<rect x="0.5" y="0.5" width="${size - 1}" height="${size - 1}" class="f-background s-input"/>`,
      `<g transform="translate(${offset} ${offset}) scale(${icon / 24})"><path d="${path}" class="f-foreground"/></g>`
    ].join('')
  })
}

/** The stat row: four cells, each three tiles wide, a mono label over a line or two. */
function statBand(top) {
  const cellWidth = (TILE * COLUMNS) / STATS.length
  const pad = 16
  const labelSize = 12
  const valueSize = 14
  const leading = 20
  const labelBaseline = top + 28
  const valueBaseline = top + 52
  const lineCount = Math.max(...STATS.map(stat => stat.lines.length))
  const height = 52 + lineCount * leading

  const cells = STATS.flatMap(({ label, lines }, i) => {
    const x = i * cellWidth + pad
    return [
      `<text x="${x}" y="${labelBaseline}" class="f-mutedForeground" font-family="'Geist Mono'" font-size="${labelSize}" font-weight="${WEIGHT_NORMAL}" letter-spacing="${TRACKING * labelSize}">${escape(label)}</text>`,
      ...lines.map(
        (line, j) =>
          `<text x="${x}" y="${valueBaseline + j * leading}" class="f-foreground" font-family="Geist" font-size="${valueSize}">${escape(line)}</text>`
      )
    ]
  })

  return {
    height,
    title: STATS.map(({ label, lines }) => `${label}: ${lines.join(' ')}`).join(' · '),
    body: [
      dividers({ top, columns: STATS.length, rows: 1, cellWidth, cellHeight: height }),
      ...cells
    ].join('')
  }
}

/** The stack strip: a brand mark centred in each tile, plain ink on the page's ground. */
function stackBand(top) {
  const icon = 24
  const rows = Math.ceil(STACK.length / COLUMNS)
  const tiles = marks.map(({ side, path }, i) => {
    const x = (i % COLUMNS) * TILE + (TILE + 1 - icon) / 2
    const y = top + Math.floor(i / COLUMNS) * TILE + (TILE + 1 - icon) / 2
    return `<g transform="translate(${x} ${y}) scale(${icon / side})"><path d="${path}" class="f-primary"/></g>`
  })

  return {
    height: rows * TILE,
    title: STACK.map(([title]) => title).join(', '),
    body: [dividers({ top, columns: COLUMNS, rows, cellWidth: TILE, cellHeight: TILE }), ...tiles].join('')
  }
}

/**
 * The stat row over the stack strip, as one panel: a single outline, and one
 * shared line between the two where each would otherwise draw its own edge.
 * They're one image because GitHub sets images inline, which leaves a gap under
 * each one that a README can't take out. The fill keeps everything on it legible
 * if the page and the system disagree about the color mode.
 */
function overview() {
  const stats = statBand(0)
  const stack = stackBand(stats.height)
  const height = stats.height + stack.height + 1

  return svg({
    width: GRID_WIDTH,
    height,
    title: `${stats.title}. Stack: ${stack.title}`,
    body: [
      themeStyle({ fonts: ['Geist', 'Geist Mono'] }),
      `<rect x="0.5" y="0.5" width="${GRID_WIDTH - 1}" height="${height - 1}" class="f-background s-input"/>`,
      `<line x1="0" y1="${stats.height + 0.5}" x2="${GRID_WIDTH}" y2="${stats.height + 0.5}" class="s-input"/>`,
      stats.body,
      stack.body
    ].join('')
  })
}

await mkdir(OUT, { recursive: true })

const files = [
  ['overview.svg', overview()],
  [`button-${SITE_BUTTON.slug}.svg`, siteButton(SITE_BUTTON)],
  ...ICON_BUTTONS.map(item => [`button-${item.slug}.svg`, iconButton(item)])
]

await Promise.all(files.map(([name, content]) => writeFile(new URL(name, OUT), content)))
console.log(`Wrote ${files.length} files to assets/`)
