import { useEffect, useState } from 'react'
import type { LevelId, Reading } from '../schema'
import { MANIFEST } from './manifest'
import type { ReadingMeta } from './meta'

export type { ReadingMeta }

/**
 * Lectures : la liste vient du manifeste (léger) ; le texte complet est chargé
 * seulement à l'ouverture (fichiers `reading/<niveau>/rNN.ts`, environ 10 textes chacun).
 */
const loaders = import.meta.glob<{ default: Reading[] }>('./{A,B,C}/*.ts')

export const readingsFor = (level: LevelId): ReadingMeta[] => MANIFEST.filter((r) => r.level === level)
export const readingMeta = (id: string) => MANIFEST.find((r) => r.id === id)

const cache = new Map<string, Reading>()

export async function loadReading(id: string): Promise<Reading | undefined> {
  const hit = cache.get(id)
  if (hit) return hit
  const meta = readingMeta(id)
  const loader = meta && loaders[`./${meta.file}`]
  if (!loader) return undefined
  for (const r of (await loader()).default) cache.set(r.id, r)
  return cache.get(id)
}

/** Hook : texte complet (`undefined` pendant le chargement ou s'il n'existe pas). */
export function useReading(id: string): { reading: Reading | undefined; loading: boolean } {
  const [state, setState] = useState(() => ({ id, reading: cache.get(id) }))
  useEffect(() => {
    let alive = true
    if (state.id !== id || !state.reading) void loadReading(id).then((reading) => alive && setState({ id, reading }))
    return () => {
      alive = false
    }
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  const reading = state.id === id ? state.reading : cache.get(id)
  return { reading, loading: !reading && !!readingMeta(id) }
}
