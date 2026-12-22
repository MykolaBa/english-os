import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * The themes are data, so their promises are tested as data: every text colour is readable on
 * every surface it sits on (WCAG AA, 4.5:1), and the places that can't read CSS variables
 * (the launch screen, the browser's bars, the manifest) use the same background.
 */

type Rgb = [number, number, number]
type Tokens = Map<string, string>

const root = join(import.meta.dirname, '..')
const read = (path: string) => readFileSync(join(root, path), 'utf8')

function declarations(css: string): Tokens {
  return new Map([...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.trim()]))
}

const scss = read('src/styles/_tokens.scss')
const [, sharedCss = '', darkCss = '', lightCss = ''] =
  /^([\s\S]*?)@mixin dark-theme \{([\s\S]*?)\n\}[\s\S]*?@mixin light-theme \{([\s\S]*?)\n\}/m.exec(
    scss,
  ) ?? []
const shared = declarations(sharedCss)
const themes = {
  dark: new Map([...shared, ...declarations(darkCss)]),
  light: new Map([...shared, ...declarations(lightCss)]),
}

function parse(tokens: Tokens, value: string): { rgb: Rgb; alpha: number } {
  const ref = /^var\((--[\w-]+)\)$/.exec(value)
  if (ref) return parse(tokens, tokens.get(ref[1]!) ?? '')
  const hex = /^#([\da-f]{6})$/i.exec(value)
  if (hex) {
    const n = parseInt(hex[1]!, 16)
    return { rgb: [n >> 16, (n >> 8) & 255, n & 255], alpha: 1 }
  }
  const rgba = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(value)
  if (!rgba) throw new Error(`Not a colour: "${value}"`)
  return { rgb: [Number(rgba[1]), Number(rgba[2]), Number(rgba[3])], alpha: Number(rgba[4]) }
}

/** The colour of a token, laid over an opaque surface when it is translucent. */
function colour(tokens: Tokens, name: string, over = '--surface'): Rgb {
  const { rgb, alpha } = parse(tokens, `var(${name})`)
  if (alpha === 1) return rgb
  const base = parse(tokens, `var(${over})`).rgb
  return rgb.map((v, i) => v * alpha + base[i]! * (1 - alpha)) as Rgb
}

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as Rgb
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].toSorted((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

const PAGE = ['--bg', '--bg-elevated', '--surface', '--surface-2']

describe.each(Object.entries(themes))('%s theme', (_, tokens) => {
  const ratio = (text: string, back: string, over?: string) =>
    contrast(colour(tokens, text), colour(tokens, back, over))

  it.each(['--text', '--text-muted', '--text-subtle', '--accent'])(
    '%s is readable on every surface',
    (text) => {
      for (const back of PAGE) expect(ratio(text, back), back).toBeGreaterThanOrEqual(4.5)
    },
  )

  it.each(['--accent', '--success', '--warning', '--danger', '--info'])(
    '%s is readable on cards and on its own soft background',
    (tone) => {
      expect(ratio(tone, '--surface')).toBeGreaterThanOrEqual(4.5)
      expect(ratio(tone, `${tone}-soft`, '--surface')).toBeGreaterThanOrEqual(4.5)
    },
  )

  it('is readable where something is selected or pressed', () => {
    expect(ratio('--text', '--accent-soft')).toBeGreaterThanOrEqual(4.5)
    expect(ratio('--text-muted', '--accent-soft')).toBeGreaterThanOrEqual(4.5)
    expect(ratio('--accent-contrast', '--accent')).toBeGreaterThanOrEqual(4.5)
    expect(ratio('--accent-contrast', '--accent-hover')).toBeGreaterThanOrEqual(4.5)
    expect(ratio('--brand-ink', '--brand-marker')).toBeGreaterThanOrEqual(4.5)
  })
})

describe('component styles', () => {
  const files = readdirSync(join(root, 'src'), { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(scss|tsx?)$/.test(file))
    .map((file) => ({ file, code: read(`src/${file}`).replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '') }))
  const styles = files.filter(
    ({ file }) => file.endsWith('.scss') && !file.endsWith('_tokens.scss'),
  )

  it('take every colour from the tokens', () => {
    const hardcoded = styles.filter(({ code }) => /#[\da-f]{3,8}\b|\b(rgb|hsl)a?\(/i.test(code))
    expect(hardcoded.map(({ file }) => file)).toEqual([])
  })

  it('use only variables that exist', () => {
    const known = new Set(
      files.flatMap(({ code }) => [...code.matchAll(/(--[\w-]+)['"]?\]?:/g)].map((m) => m[1])),
    )
    const unknown = files.flatMap(({ file, code }) =>
      [...code.matchAll(/var\((--[\w-]+)/g)]
        .filter((m) => !known.has(m[1]))
        .map((m) => `${file}: ${m[1]}`),
    )
    expect(unknown).toEqual([])
  })
})

describe('colours outside the stylesheet', () => {
  const html = read('index.html')

  it('opens on the page background of each theme', () => {
    const dark = themes.dark.get('--bg')!
    const light = themes.light.get('--bg')!
    expect(html).toContain(`<meta name="theme-color" content="${dark}" />`)
    const splash = [...html.matchAll(/--sp-bg: (#[\da-f]{6})/g)].map((m) => m[1])
    expect(splash).toEqual([dark, light, light])
    const manifest = read('vite.config.ts')
    expect(manifest).toContain(`theme_color: '${dark}'`)
    expect(manifest).toContain(`background_color: '${dark}'`)
  })

  it('draws the launch screen with the same marker and ink', () => {
    expect(html).toContain(`--sp-marker: ${shared.get('--brand-marker')};`)
    expect(html).toContain(`--sp-ink: ${shared.get('--brand-ink')};`)
  })
})
