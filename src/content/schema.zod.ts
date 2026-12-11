// Schémas zod du contenu : utilisés uniquement par les tests (pas inclus dans l'app).
import { z } from 'zod'

export const LevelId = z.enum(['A', 'B', 'C'])
export type LevelId = z.infer<typeof LevelId>

/** Texte bilingue : `fr` est réservé au niveau A. */
const Bi = z.object({ en: z.string().min(1), fr: z.string().optional() })

const Example = z.object({ en: z.string().min(1), fr: z.string().optional() })

const LessonBlock = z.object({
  title: z.string().min(1),
  titleEn: z.string().optional(), // titre anglais du bloc (niveau A)
  fr: z.string().optional(), // explication en français (niveau A)
  en: z.string().min(1), // règle en anglais
  examples: z.array(Example).default([]),
  table: z.array(z.array(z.string())).optional(), // première ligne = en-tête
  tableEn: z.array(z.array(z.string())).optional(), // version anglaise du tableau (niveau A)
})

const Explain = z.string().optional()
/** Explication en anglais (niveau A, affichée quand l'interface est en anglais). */
const ExplainEn = z.string().optional()

/** Texte à trous : chaque « ___ » du prompt correspond à une entrée de `blanks`. */
const GapItem = z.object({
  prompt: z.string().min(1),
  blanks: z.array(z.array(z.string().min(1)).min(1)).min(1),
  hint: z.string().optional(),
  explain: Explain,
  explainEn: ExplainEn,
})

const ChoiceItem = z.object({
  prompt: z.string().min(1),
  options: z.array(z.string().min(1)).min(2),
  answer: z.number().int().min(0),
  explain: Explain,
  explainEn: ExplainEn,
})

/** Remettre dans l'ordre : `words` dans le bon ordre (affichés mélangés). */
const OrderItem = z.object({
  words: z.array(z.string().min(1)).min(3),
  alt: z.array(z.string()).optional(), // autres phrases acceptées
  fr: z.string().optional(),
  explain: Explain,
  explainEn: ExplainEn,
})

/** Réponse libre : correction d'erreur, transformation ou traduction. */
const TextItem = z.object({
  prompt: z.string().min(1),
  answers: z.array(z.string().min(1)).min(1),
  explain: Explain,
  explainEn: ExplainEn,
})

const MatchPair = z.tuple([z.string().min(1), z.string().min(1)])

const Instruction = Bi

export const Exercise = z.discriminatedUnion('type', [
  z.object({ type: z.literal('gap'), instruction: Instruction, items: z.array(GapItem).min(1) }),
  z.object({ type: z.literal('choice'), instruction: Instruction, items: z.array(ChoiceItem).min(1) }),
  z.object({ type: z.literal('order'), instruction: Instruction, items: z.array(OrderItem).min(1) }),
  z.object({ type: z.literal('correct'), instruction: Instruction, items: z.array(TextItem).min(1) }),
  z.object({ type: z.literal('transform'), instruction: Instruction, items: z.array(TextItem).min(1) }),
  z.object({ type: z.literal('translate'), instruction: Instruction, items: z.array(TextItem).min(1) }),
  z.object({ type: z.literal('match'), instruction: Instruction, pairs: z.array(MatchPair).min(3) }),
])
export type Exercise = z.infer<typeof Exercise>
export type ExerciseType = Exercise['type']

export const Unit = z.object({
  level: LevelId,
  number: z.number().int().positive(),
  title: z.string().min(1),
  titleEn: z.string().optional(), // titre anglais (niveau A)
  summary: Bi,
  lesson: z.array(LessonBlock).min(1),
  exercises: z.array(Exercise).min(1),
})
export type Unit = z.infer<typeof Unit>
export type UnitInput = z.input<typeof Unit>
export type LessonBlock = z.infer<typeof LessonBlock>
export type GapItem = z.infer<typeof GapItem>
export type ChoiceItem = z.infer<typeof ChoiceItem>
export type OrderItem = z.infer<typeof OrderItem>
export type TextItem = z.infer<typeof TextItem>

/** Texte de lecture avec questions de compréhension. */
export const Reading = z.object({
  id: z.string().min(1),
  level: LevelId,
  title: z.string().min(1),
  titleFr: z.string().optional(),
  text: z.string().min(1), // paragraphes séparés par une ligne vide
  glossary: z.array(z.tuple([z.string(), z.string()])).optional(), // [mot, traduction] (niveau A)
  questions: z.array(ChoiceItem).min(3),
})
export type Reading = z.infer<typeof Reading>

