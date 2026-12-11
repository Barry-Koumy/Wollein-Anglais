// Tout le contenu chargé d'un coup et validé avec zod : réservé aux tests.
import { Unit as UnitSchema, Reading as ReadingSchema } from './schema.zod'
import { unitId, type Reading, type Unit } from './schema'
import { LEVELS } from './syllabus'
import { getLoadedUnit, registerUnits, type LoadedUnit } from './index'

const unitModules = import.meta.glob<{ default: unknown }>('./{A,B,C}/**/u*.ts', { eager: true })
const readingModules = import.meta.glob<{ default: unknown[] }>('./reading/{A,B,C}/*.ts', { eager: true })

export const contentErrors: string[] = []
const seen = new Set<string>()
const valid: Unit[] = []

for (const [path, mod] of Object.entries(unitModules)) {
  const parsed = UnitSchema.safeParse(mod.default)
  if (!parsed.success) {
    contentErrors.push(`${path}: ${parsed.error.message}`)
    continue
  }
  const u = parsed.data as Unit
  const id = unitId(u.level, u.number)
  if (seen.has(id)) contentErrors.push(`${path}: identifiant en double ${id}`)
  if (!LEVELS[u.level].sections.some((s) => s.units.some((x) => x.n === u.number)))
    contentErrors.push(`${path}: unité ${id} absente du programme`)
  if (!path.startsWith(`./${u.level}/`) || !path.endsWith(`/u${String(u.number).padStart(3, '0')}.ts`))
    contentErrors.push(`${path}: le nom du fichier ne correspond pas à ${id}`)
  seen.add(id)
  valid.push(u)
}
registerUnits(valid)

export const ALL_UNITS: LoadedUnit[] = valid.map((u) => getLoadedUnit(unitId(u.level, u.number))!).sort((a, b) => a.id.localeCompare(b.id))

export const ALL_READINGS: Reading[] = []
for (const [path, mod] of Object.entries(readingModules)) {
  for (const r of mod.default) {
    const parsed = ReadingSchema.safeParse(r)
    if (parsed.success) ALL_READINGS.push(parsed.data as Reading)
    else contentErrors.push(`${path}: ${parsed.error.message}`)
  }
}
