import assert from 'node:assert/strict'
import { readFile, readdir, writeFile, copyFile, mkdtemp, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { tmpdir } from 'node:os'
import vm from 'node:vm'

const [dir, mode] = process.argv.slice(2)
assert(dir, 'Usage: node tests/upstream.mjs PATH_TO_UPSTREAM_CHECKOUT')
assert(existsSync(path.join(dir, 'src/renderer/src/components/settings/appearance-confis.tsx')),
  'Native theme editor is absent in this upstream checkout. The editor-based installation was checked on 1.4.1/1.6.1; 1.7.1 removed it and the checked 1.7.4 still ignores default.css. See README.md#compatibility.')
const read = (file) => readFile(path.join(dir, file), 'utf8')
const [upstream, appearance, actions, style, profile] = await Promise.all([
  read('src/main/resolve/theme.ts'),
  read('src/renderer/src/components/settings/appearance-confis.tsx'),
  read('src/renderer/src/components/settings/actions.tsx'),
  read('src/renderer/src/assets/main.css'),
  read('src/main/config/profile.ts'),
])
const css = await readFile(new URL('../neutral.css', import.meta.url), 'utf8')
assert(css.startsWith('/* Koala Neutral */'))
assert(!/(?:url\(|@import|javascript:)/i.test(css), 'Theme must not fetch resources')
for (const name of ['background', 'foreground', 'card', 'sidebar', 'profile-active', 'stroke-power-on', 'stroke-power-off']) {
  assert(style.includes(`--${name}:`), `Upstream token missing: ${name}`)
  assert.equal(css.split(`--${name}:`).length - 1, 2, `Light/dark override: ${name}`)
}
assert.match(actions, /EASTER_EGG_TAP_COUNT = 7/)
assert.match(appearance, /await writeTheme\(customTheme, css\)/)
assert.match(profile, /customCss\s*\|\|\s*'default\.css'/)

if (mode === '--source-only') {
  console.log('Upstream theme source checks passed.')
  process.exit(0)
}
const { stripTypeScriptTypes } = await import('node:module')
const tmp = await mkdtemp(path.join(tmpdir(), 'koala-neutral-'))
try {
  const paths = path.join(tmp, 'userData', 'themes')
  await (await import('node:fs/promises')).mkdir(paths, { recursive: true })
  let displayed
  const makeLoader = () => {
    const code = upstream.slice(
      upstream.indexOf('let insertedCSSKeyMain'),
      upstream.indexOf('export async function downloadCustomCss'),
    ).replaceAll('export async function', 'async function')
    assert(code.includes('async function resolveThemes'))
    return vm.runInNewContext(stripTypeScriptTypes(code) +
      '\n;({resolveThemes, importThemes, readTheme, writeTheme, applyTheme})', {
        copyFile, readdir, readFile, writeFile, existsSync, path, themesDir: () => paths, t: () => 'Default',
        mainWindow: { webContents: { removeInsertedCSS: () => {}, insertCSS: (s) => { displayed = s; return 'theme' } } },
        floatingWindow: undefined,
        customTrayWindow: undefined,
      })
  }

  const initial = makeLoader()
  assert.equal((await initial.resolveThemes())[0].key, 'default.css')
  assert.equal(await initial.readTheme('default.css'), '')
  await initial.writeTheme('default.css', css)
  await initial.applyTheme('default.css')
  assert.equal(displayed, css)
  assert.equal((await initial.resolveThemes())[0].label, 'Koala Neutral')

  const restarted = makeLoader()
  await restarted.applyTheme('default.css')
  assert.equal(displayed, css)
  const input = path.join(tmp, 'neutral.css')
  await writeFile(input, css)
  await restarted.importThemes([input])
  const named = (await restarted.resolveThemes()).find((x) => x.key.endsWith('-neutral.css'))
  assert.equal(named?.label, 'Koala Neutral')
  assert.equal(await restarted.readTheme(named.key), css)
  await restarted.writeTheme('default.css', '')
  await restarted.applyTheme('default.css')
  assert.equal(displayed, '')
  console.log('Native upstream loader: default edit, restart, named import, restore passed; theme source checks passed.')
} finally {
  await rm(tmp, { recursive: true, force: true })
}
