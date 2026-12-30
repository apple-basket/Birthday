import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdir, writeFile, readFile } from 'node:fs/promises'

const result = await build({
  configFile: false,
  plugins: [react()],
  logLevel: 'error',
  build: {
    write: false,
    assetsInlineLimit: 100000,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { input: 'src/main.jsx', output: { inlineDynamicImports: true, format: 'iife' } },
  },
})
let script = result.output.find((f) => f.type === 'chunk').code
const css = result.output.find((f) => f.fileName.endsWith('.css')).source
for (const [file, mime] of Object.entries({
  'nocturne.mp3': 'audio/mpeg',
})) {
  const src = 'data:' + mime + ';base64,' + (await readFile('public/' + file, 'base64'))
  script = script.replaceAll('./' + file, () => src)
}
const notices = await Promise.all(
  ['Anton', 'DM-Sans', 'Lilita-One', 'Patrick-Hand', 'happybirthday'].map((font) =>
    readFile('public/licenses/' + font + '.txt', 'utf8'),
  ),
)
const page =
  '<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Birthday Exhibition</title><style>' +
  css +
  '</style><body><div id="root"></div><script>window.voyageGift=/*YOUR_WISH*/null;<\/script><script>' +
  script.replace(/<\/script/gi, '<\\/script') +
  '<\/script></body></html>'
await mkdir('dist', { recursive: true })
await writeFile('dist/keepsake.html', page + '<!--' + notices.join('\n').replaceAll('--', '—') + '-->')
