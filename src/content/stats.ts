import { unitId, type LevelId } from './schema'
import { LEVELS } from './syllabus'
import { isPassed, type UnitProgress } from '../store/progress'

/** Unités validées / nombre total d'unités du programme du niveau (ex. 2 / 115). */
export function levelStats(level: LevelId, units: Record<string, UnitProgress>) {
  const all = LEVELS[level].sections.flatMap((s) => s.units)
  const done = all.filter((u) => isPassed(units[unitId(level, u.n)])).length
  return { done, total: all.length }
}
