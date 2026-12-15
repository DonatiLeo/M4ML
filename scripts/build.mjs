import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const siteRoot = path.resolve(__dirname, '..')
const distRoot = path.join(siteRoot, 'dist')

const basePath = (process.env.BASE_PATH || '/').replace(/\/?$/, '/')
const decks = ['CM0', 'CM1', 'CM2', 'CM3']

fs.rmSync(distRoot, { recursive: true, force: true })
fs.mkdirSync(distRoot, { recursive: true })

// Copy portal into distRoot
fs.cpSync(path.join(siteRoot, 'portal'), distRoot, { recursive: true })

for (const deck of decks) {
  const deckDir = path.join(siteRoot, deck)
  const outDir = path.join(distRoot, deck)
  const deckBase = `${basePath}${deck}/`
  console.log(`Building ${deck} with base ${deckBase}...`)
  execSync(`npx slidev build --base "${deckBase}" --out "${outDir}"`, {
    cwd: deckDir,
    stdio: 'inherit',
  })
}

console.log('All decks and portal built into dist/')
