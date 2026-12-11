// Types du contenu, sans dépendance d'exécution (zod est réservé aux tests : voir schema.zod.ts).

export type LevelId = 'A' | 'B' | 'C'
export const LEVEL_IDS: readonly LevelId[] = ['A', 'B', 'C']
export const parseLevel = (s: string | undefined, fallback: LevelId = 'A'): LevelId =>
  (LEVEL_IDS as readonly string[]).includes(s ?? '') ? (s as LevelId) : fallback

/** Texte bilingue : `fr` est réservé au niveau A. */
export interface Bi {
  en: string
  fr?: string
}

export interface LessonBlock {
  title: string
  titleEn?: string // titre anglais du bloc (niveau A)
  fr?: string // explication en français (niveau A)
  en: string // règle en anglais
  examples?: { en: string; fr?: string }[]
  table?: string[][] // première ligne = en-tête
  tableEn?: string[][] // version anglaise du tableau (niveau A)
}

interface Explained {
  explain?: string
  /** Explication en anglais (niveau A, affichée quand l'interface est en anglais). */
  explainEn?: string
}

/** Texte à trous : chaque « ___ » du prompt correspond à une entrée de `blanks`. */
export interface GapItem extends Explained {
  prompt: string
  blanks: string[][]
  hint?: string
}

export interface ChoiceItem extends Explained {
  prompt: string
  options: string[]
  answer: number
}

/** Remettre dans l'ordre : `words` dans le bon ordre (affichés mélangés). */
export interface OrderItem extends Explained {
  words: string[]
  alt?: string[] // autres phrases acceptées
  fr?: string
}

/** Réponse libre : correction d'erreur, transformation ou traduction. */
export interface TextItem extends Explained {
  prompt: string
  answers: string[]
}

export type Exercise =
  | { type: 'gap'; instruction: Bi; items: GapItem[] }
  | { type: 'choice'; instruction: Bi; items: ChoiceItem[] }
  | { type: 'order'; instruction: Bi; items: OrderItem[] }
  | { type: 'correct' | 'transform' | 'translate'; instruction: Bi; items: TextItem[] }
  | { type: 'match'; instruction: Bi; pairs: [string, string][] }
export type ExerciseType = Exercise['type']

export interface Unit {
  level: LevelId
  number: number
  title: string
  titleEn?: string // titre anglais (niveau A)
  summary: Bi
  lesson: LessonBlock[]
  exercises: Exercise[]
}
export type UnitInput = Unit

/** Texte de lecture avec questions de compréhension. */
export interface Reading {
  id: string
  level: LevelId
  title: string
  titleFr?: string
  text: string // paragraphes séparés par une ligne vide
  glossary?: [string, string][] // [mot, traduction] (niveau A)
  questions: ChoiceItem[]
}

export const unitId = (level: LevelId, n: number) => `${level}-${String(n).padStart(3, '0')}`

/** Aides pour écrire le contenu avec typage. */
export const defineUnit = (u: Unit): Unit => u
export const defineReading = (r: Reading): Reading => r
