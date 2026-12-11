import { useEffect, useState } from 'react'
import { unitId, type LevelId, type Unit } from './schema'
import { LEVELS } from './syllabus'

/**
 * Chargement des unités à la demande : chaque fichier `u012.ts` devient un petit morceau
 * séparé, téléchargé seulement quand on ouvre l'unité. La liste des unités disponibles
 * se déduit des chemins de fichiers, sans rien charger.
 */
const loaders = import.meta.glob<{ default: Unit }>('./{A,B,C}/**/u*.ts')

export interface LoadedUnit extends Unit {
  id: string
  sectionId: string
}

const PATH = /\.\/([ABC])\/.*\/u(\d+)\.ts$/
const paths = new Map<string, string>() // id → chemin
for (const p of Object.keys(loaders)) {
  const m = PATH.exec(p)
  if (m) paths.set(unitId(m[1] as LevelId, Number(m[2])), p)
}

const sectionIdOf = (level: LevelId, n: number) =>
  LEVELS[level].sections.find((s) => s.units.some((u) => u.n === n))?.id ?? ''

/** L'unité existe-t-elle (contenu rédigé) ? */
export const hasUnit = (id: string) => paths.has(id)
export const availableId = (level: LevelId, n: number) => {
  const id = unitId(level, n)
  return paths.has(id) ? id : undefined
}

/** Identifiants des unités rédigées d'une section, dans l'ordre du programme. */
export function sectionUnitIds(level: LevelId, sectionId: string): string[] {
  const section = LEVELS[level].sections.find((s) => s.id === sectionId)
  return (section?.units ?? []).map((u) => unitId(level, u.n)).filter(hasUnit)
}

/** Identifiants des unités rédigées d'un niveau, dans l'ordre. */
export function levelUnitIds(level: LevelId): string[] {
  return LEVELS[level].sections.flatMap((s) => sectionUnitIds(level, s.id))
}

const cache = new Map<string, LoadedUnit>()

function prepare(u: Unit): LoadedUnit {
  return { ...u, id: unitId(u.level, u.number), sectionId: sectionIdOf(u.level, u.number) }
}

/** Enregistre des unités déjà chargées (utilisé par les tests). */
export function registerUnits(list: Unit[]) {
  for (const u of list) {
    const lu = prepare(u)
    cache.set(lu.id, lu)
  }
}

/** Unité déjà en mémoire (sinon `undefined`). */
export const getLoadedUnit = (id: string) => cache.get(id)

export async function loadUnit(id: string): Promise<LoadedUnit | undefined> {
  const hit = cache.get(id)
  if (hit) return hit
  const path = paths.get(id)
  if (!path) return undefined
  const mod = await loaders[path]()
  const unit = prepare(mod.default)
  cache.set(id, unit)
  return unit
}

export async function loadUnits(ids: string[]): Promise<LoadedUnit[]> {
  const list = await Promise.all([...new Set(ids)].map(loadUnit))
  return list.filter((u): u is LoadedUnit => !!u)
}

/** Hook : charge une unité. `loading` reste vrai tant qu'elle n'est pas en mémoire. */
export function useUnit(id: string): { unit: LoadedUnit | undefined; loading: boolean } {
  const [state, setState] = useState(() => ({ id, unit: cache.get(id) }))
  useEffect(() => {
    let alive = true
    if (state.id !== id || !state.unit) {
      void loadUnit(id).then((unit) => alive && setState({ id, unit }))
    }
    return () => {
      alive = false
    }
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  const current = state.id === id ? state.unit : cache.get(id)
  return { unit: current, loading: !current && hasUnit(id) }
}
