import type { LevelId } from '../schema'

/** Informations légères sur un texte (sans le texte lui-même). */
export interface ReadingMeta {
  id: string
  level: LevelId
  file: string // fichier qui contient le texte, ex. « A/r01.ts »
  title: string
  titleFr?: string
  teaser: string // début du texte
  n: number // nombre de questions
}
