// Génère src/content/reading/manifest.ts : la liste légère des textes (sans le texte),
// pour afficher les listes et les compteurs sans charger les lectures.
// Les fichiers de lecture n'importent que des types : Node les exécute directement.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(import.meta.dirname, '..', 'src', 'content', 'reading')
const out = join(root, 'manifest.ts')
const entries = []
for (const level of ['A', 'B', 'C']) {
  const dir = join(root, level)
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.ts')).sort()) {
    const mod = await import(pathToFileURL(join(dir, f)).href)
    for (const r of mod.default) {
      const first = r.text.split('\n')[0]
      entries.push({
        id: r.id,
        level: r.level,
        file: `${level}/${f}`,
        title: r.title,
        ...(r.titleFr ? { titleFr: r.titleFr } : {}),
        teaser: first.length > 140 ? first.slice(0, 137).replace(/\s+\S*$/, '') + '…' : first,
        n: r.questions.length,
      })
    }
  }
}
const body =
  '// Fichier généré par scripts/build-reading-manifest.mjs : ne pas modifier à la main.\n' +
  "import type { ReadingMeta } from './meta'\n\n" +
  `export const MANIFEST: ReadingMeta[] = ${JSON.stringify(entries, null, 1)}\n`
// Liste légère (identifiants seulement) pour l'accueil, qui n'a pas besoin du manifeste complet.
const idsOut = out.replace(/manifest\.ts$/, 'ids.ts')
const ids = { A: [], B: [], C: [] }
for (const e of entries) ids[e.level].push(e.id)
const idsBody =
  '// Fichier généré par scripts/build-reading-manifest.mjs : ne pas modifier à la main.\n' +
  `export const READING_IDS: Record<'A' | 'B' | 'C', string[]> = ${JSON.stringify(ids)}\n`
const check = process.argv.includes('--check')
const oldIds = (() => {
  try {
    return readFileSync(idsOut, 'utf8')
  } catch {
    return ''
  }
})()
if (check && oldIds !== idsBody) {
  console.error('ids.ts est périmé : lancez npm run manifest')
  process.exit(1)
} else if (!check && oldIds !== idsBody) writeFileSync(idsOut, idsBody)
const old = (() => {
  try {
    return readFileSync(out, 'utf8')
  } catch {
    return ''
  }
})()
if (check) {
  if (old !== body) {
    console.error('manifest.ts est périmé : lancez npm run manifest')
    process.exit(1)
  }
} else if (old !== body) writeFileSync(out, body)
console.log(`${entries.length} textes dans le manifeste`)
