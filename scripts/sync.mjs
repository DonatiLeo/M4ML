import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const siteRoot = path.resolve(__dirname, '..')
const courseRoot = path.resolve(siteRoot, '..')

const decks = ['CM0', 'CM1', 'CM2', 'CM3']

function stripNotes(md) {
  return md.replace(/\n<!--[\s\S]*?-->\s*(?=\n---|\s*$)/g, '')
}

function copyDir(src, dest, transformMd = false) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.DS_Store') {
      continue
    }
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath, transformMd)
    } else if (transformMd && entry.name === 'slides.md') {
      const content = fs.readFileSync(srcPath, 'utf8')
      fs.writeFileSync(destPath, stripNotes(content), 'utf8')
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

// Sync shared theme
const themeDest = path.join(siteRoot, 'packages', 'theme')
fs.rmSync(themeDest, { recursive: true, force: true })
copyDir(path.join(courseRoot, 'packages', 'theme'), themeDest)

// Sync portal logos
const portalAssetsDest = path.join(siteRoot, 'portal', 'assets')
fs.mkdirSync(portalAssetsDest, { recursive: true })
for (const logo of ['logo-uca-ds4h.png', 'logo-miage-nice.jpg']) {
  const srcLogo = path.join(courseRoot, 'packages', 'theme', 'assets', logo)
  if (fs.existsSync(srcLogo)) {
    fs.copyFileSync(srcLogo, path.join(portalAssetsDest, logo))
  }
}

// Sync each deck
for (const deck of decks) {
  const deckDest = path.join(siteRoot, deck)
  fs.rmSync(deckDest, { recursive: true, force: true })
  copyDir(path.join(courseRoot, deck), deckDest, true)
  console.log(`Synced ${deck} (notes stripped)`)
}
