import { cp, mkdir, readdir, rename } from 'node:fs/promises'

const entries = await readdir('dist', { withFileTypes: true })
await mkdir('dist/client', { recursive: true })
for (const entry of entries) {
  if (entry.name === 'client') continue
  await rename(`dist/${entry.name}`, `dist/client/${entry.name}`)
}

await mkdir('dist/server', { recursive: true })
await mkdir('dist/.openai', { recursive: true })
await cp('worker/index.js', 'dist/server/index.js')
await cp('.openai/hosting.json', 'dist/.openai/hosting.json')
