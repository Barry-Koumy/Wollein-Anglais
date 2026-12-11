import type { ChoiceItem, Exercise, GapItem, OrderItem, TextItem } from '../content/schema'
import { getLoadedUnit, type LoadedUnit } from '../content'
import { matches } from './checkAnswer'

/** Une question jouable = un item d'exercice (ou un exercice « match » entier). */
export type Question =
  | { key: string; kind: 'gap'; instruction: Exercise['instruction']; item: GapItem }
  | { key: string; kind: 'choice'; instruction: Exercise['instruction']; item: ChoiceItem }
  | { key: string; kind: 'order'; instruction: Exercise['instruction']; item: OrderItem }
  | {
      key: string
      kind: 'correct' | 'transform' | 'translate'
      instruction: Exercise['instruction']
      item: TextItem
    }
  | { key: string; kind: 'match'; instruction: Exercise['instruction']; pairs: [string, string][] }

/** Clé stable d'un item : `A-001#2#5` (unité, exercice, item). */
export const itemKey = (unitId: string, ex: number, item: number) => `${unitId}#${ex}#${item}`

export function exerciseQuestions(unitId: string, exIndex: number, ex: Exercise): Question[] {
  const instruction = ex.instruction
  switch (ex.type) {
    case 'match':
      return [{ key: itemKey(unitId, exIndex, 0), kind: 'match', instruction, pairs: ex.pairs }]
    case 'gap':
      return ex.items.map((item, i) => ({ key: itemKey(unitId, exIndex, i), kind: 'gap', instruction, item }))
    case 'choice':
      return ex.items.map((item, i) => ({ key: itemKey(unitId, exIndex, i), kind: 'choice', instruction, item }))
    case 'order':
      return ex.items.map((item, i) => ({ key: itemKey(unitId, exIndex, i), kind: 'order', instruction, item }))
    default:
      return ex.items.map((item, i) => ({ key: itemKey(unitId, exIndex, i), kind: ex.type, instruction, item }))
  }
}

export function unitQuestions(unit: LoadedUnit): Question[] {
  return unit.exercises.flatMap((ex, i) => exerciseQuestions(unit.id, i, ex))
}

/** Retrouve une question à partir de sa clé (pour la révision). L'unité doit être déjà chargée. */
export function questionByKey(key: string): Question | undefined {
  const [unitId, ex, item] = key.split('#')
  const unit = getLoadedUnit(unitId)
  const exercise = unit?.exercises[Number(ex)]
  if (!unit || !exercise) return undefined
  return exerciseQuestions(unit.id, Number(ex), exercise)[Number(item)]
}

export const unitIdOfKey = (key: string) => key.split('#')[0]

/** Réponse correcte, prête à afficher. */
export function expectedAnswer(q: Question): string {
  switch (q.kind) {
    case 'gap': {
      let i = 0
      return q.item.prompt.replace(/___/g, () => q.item.blanks[i++]?.[0] ?? '___')
    }
    case 'choice':
      return q.item.options[q.item.answer]
    case 'order':
      return q.item.words.join(' ')
    case 'match':
      return q.pairs.map(([a, b]) => `${a} → ${b}`).join(' · ')
    default:
      return q.item.answers[0]
  }
}

export function checkGap(item: GapItem, given: string[]) {
  return item.blanks.every((accepted, i) => matches(given[i] ?? '', accepted))
}

export function checkOrder(item: OrderItem, given: string) {
  return matches(given, [item.words.join(' '), ...(item.alt ?? [])])
}

export function checkText(item: TextItem, given: string) {
  return matches(given, item.answers)
}

export function shuffle<T>(arr: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Mélange des mots pour un exercice « order », jamais dans l'ordre correct si possible. */
export function shuffledWords(words: string[]): string[] {
  if (new Set(words).size < 2) return [...words]
  for (let t = 0; t < 10; t++) {
    const s = shuffle(words)
    if (s.join(' ') !== words.join(' ')) return s
  }
  return [...words].reverse()
}
