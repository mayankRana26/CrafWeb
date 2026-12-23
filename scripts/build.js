import { imageStorage } from '../backend/services/cloudinary.js'
import { build } from 'esbuild'
import { mkdir, cp, copyFile, rm } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
if (process.env.VERCEL_ENV === 'production')
  console.log('Production image storage — ' + imageStorage())
await rm('dist', { recursive: true, force: true })
await mkdir('dist/public', { recursive: true })
await cp('frontend/public', 'dist/public', { recursive: true })
for (const [alias, family] of [
  ['heading', 'plus-jakarta-sans'],
  ['body', 'manrope'],
]) {
  const dir = 'node_modules/@fontsource-variable/' + family + '/'
  await copyFile(
    dir + 'files/' + family + '-latin-wght-normal.woff2',
    'dist/public/' + alias + '.woff2',
  )
  await copyFile(dir + 'LICENSE', 'dist/public/' + family + '-license.txt')
}
const devanagari = 'node_modules/@fontsource/noto-sans-devanagari/'
await copyFile(
  devanagari + 'files/noto-sans-devanagari-devanagari-400-normal.woff2',
  'dist/public/hindi.woff2',
)
await copyFile(
  devanagari + 'LICENSE',
  'dist/public/noto-devanagari-license.txt',
)
const config = {
  bundle: true,
  jsx: 'automatic',
  target: 'es2022',
  define: { 'process.env.NODE_ENV': '"production"' },
}
await build({
  ...config,
  entryPoints: ['frontend/src/site.jsx'],
  format: 'esm',
  splitting: true,
  chunkNames: 'assets/[name]-[hash]',
  outdir: 'dist/public',
  minify: true,
})
await build({
  ...config,
  entryPoints: ['frontend/src/admin.jsx'],
  format:'esm',splitting:true,chunkNames:'assets/admin-[name]-[hash]',
  outdir: 'dist/public',
  minify: true,
})
await build({
  ...config,
  entryPoints: ['frontend/src/render.jsx'],
  platform: 'node',
  packages: 'external',
  format: 'esm',
  outfile: 'dist/render.js',
})
// Vercel disables require(ESM). Bundle sanitize-html and its ESM parser
// together so the runtime never has to load htmlparser2 from CommonJS.
await build({
  entryPoints: ['sanitize-html'],
  platform: 'node',
  bundle: true,
  format: 'cjs',
  target: 'node24',
  outfile: 'dist/sanitize.cjs',
})
execFileSync(
  process.execPath,
  [
    'node_modules/@tailwindcss/cli/dist/index.mjs',
    '-i',
    'frontend/src/styles.css',
    '-o',
    'dist/public/styles.css',
    '--minify',
  ],
  { stdio: 'inherit' },
)
console.log('Built site, CRM and React server renderer.')
