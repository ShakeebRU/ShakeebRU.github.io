import { cpSync, rmSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('dist')
const root = resolve('.')

for (const name of ['index.html', 'favicon.svg', 'icons.svg', '.nojekyll']) {
  const from = resolve(dist, name)
  if (existsSync(from)) cpSync(from, resolve(root, name), { force: true })
}

for (const folder of ['assets', 'projects']) {
  const from = resolve(dist, folder)
  const to = resolve(root, folder)
  if (existsSync(to)) rmSync(to, { recursive: true, force: true })
  if (existsSync(from)) cpSync(from, to, { recursive: true })
}

console.log('Copied GitHub Pages files to repo root.')
