import { cpSync, rmSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('dist')
const root = resolve('.')

for (const name of ['index.html', 'favicon.svg', 'icons.svg', '.nojekyll']) {
  const from = resolve(dist, name)
  if (existsSync(from)) cpSync(from, resolve(root, name), { force: true })
}

const assetsFrom = resolve(dist, 'assets')
const assetsTo = resolve(root, 'assets')
if (existsSync(assetsTo)) rmSync(assetsTo, { recursive: true, force: true })
if (existsSync(assetsFrom)) cpSync(assetsFrom, assetsTo, { recursive: true })

console.log('Copied GitHub Pages files to repo root.')
