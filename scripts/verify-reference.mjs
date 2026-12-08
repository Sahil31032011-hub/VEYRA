import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const manifest = JSON.parse(await readFile('reference-manifest.json', 'utf8'))
const failed = []
const deploymentAdaptations = new Map([
  ['src/App.tsx', ["const MEDIA = import.meta.env.BASE_URL + 'media/'", "href={import.meta.env.BASE_URL}"]],
  ['src/HoverVideo.tsx', ["const MEDIA = import.meta.env.BASE_URL + 'media/'"]],
  ['src/appearance.ts', ["const MEDIA = import.meta.env.BASE_URL + 'media/'"]],
  ['src/content.ts', ["const MEDIA = import.meta.env.BASE_URL + 'media/'"]],
])

for (const entry of manifest.files) {
  if (deploymentAdaptations.has(entry.path)) continue
  try {
    let bytes = await readFile(entry.path)
    if (entry.text) bytes = Buffer.from(bytes.toString('utf8').replace(/\r\n/g, '\n'))
    const hash = createHash('sha256').update(bytes).digest('hex')
    if (hash !== entry.sha256) failed.push(entry.path)
  } catch { failed.push(entry.path) }
}

for (const [path, required] of deploymentAdaptations) {
  try {
    const source = (await readFile(path, 'utf8')).replace(/\r\n/g, '\n')
    if (required.some(fragment => !source.includes(fragment))) failed.push(path + ' (deployment base-path adaptation missing)')
    if (/['"]\/media\//.test(source)) failed.push(path + ' (absolute media URL remains)')
  } catch { failed.push(path + ' (missing)') }
}

if (failed.length) {
  console.error('Reference/deployment verification failed: ' + failed.join(', '))
  process.exitCode = 1
} else {
  console.log(`PASS: ${manifest.files.length - deploymentAdaptations.size} original reference files match; ${deploymentAdaptations.size} documented GitHub Pages base-path adaptations pass.`)
}
