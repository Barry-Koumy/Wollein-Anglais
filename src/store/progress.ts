import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { LevelId } from '../content/schema'
import { appStorage } from '../platform/storage'
import { DAY, INTERVALS, isDue, MAX_BOX, onMistake, onSuccess, type ReviewCard } from '../engine/review'

export type UiLang = 'fr' | 'en'

export interface UnitProgress {
  best: number // meilleur score, 0..1
  attempts: number
  last: number // timestamp
}

/** Suivi d'un verbe irrégulier dans les quiz (répétition espacée). */
export interface VerbStat {
  right: number
  wrong: number
  streak: number // bonnes réponses d'affilée
  box: number
  due: number
}

/** Un verbe devient « maîtrisé » après ce nombre de bonnes réponses d'affilée. */
export const VERB_STREAK_TO_MASTER = 3

export interface ProgressState {
  units: Record<string, UnitProgress>
  sections: Record<string, UnitProgress> // tests récapitulatifs (clé `A:present`)
  review: Record<string, ReviewCard>
  xp: number
  streak: { count: number; lastDay: string }
  placement?: { level: LevelId; score: number; date: number }
  currentLevel: LevelId
  uiLang: UiLang
  masteredVerbs: string[]
  verbStats: Record<string, VerbStat>
  readings: Record<string, UnitProgress>

  recordUnit(unitId: string, score: number, mistakes: string[], correct: string[]): void
  recordSection(key: string, score: number, mistakes: string[]): void
  recordReview(key: string, correct: boolean): void
  setPlacement(level: LevelId, score: number): void
  setLevel(level: LevelId): void
  addXp(n: number): void
  setUiLang(lang: UiLang): void
  toggleVerb(base: string): void
  setVerbsMastered(bases: string[], mastered: boolean): void
  recordVerb(base: string, correct: boolean): void
  recordReading(id: string, score: number): void
  reset(): void
}

const today = (d = new Date()) => d.toISOString().slice(0, 10)

function bumpStreak(streak: ProgressState['streak']): ProgressState['streak'] {
  const t = today()
  if (streak.lastDay === t) return streak
  const yesterday = today(new Date(Date.now() - 86400000))
  return { count: streak.lastDay === yesterday ? streak.count + 1 : 1, lastDay: t }
}

function merge(prev: UnitProgress | undefined, score: number): UnitProgress {
  return { best: Math.max(prev?.best ?? 0, score), attempts: (prev?.attempts ?? 0) + 1, last: Date.now() }
}

const initial = {
  units: {},
  sections: {},
  review: {},
  xp: 0,
  streak: { count: 0, lastDay: '' },
  placement: undefined,
  currentLevel: 'A' as LevelId,
  uiLang: 'fr' as UiLang,
  masteredVerbs: [] as string[],
  verbStats: {} as Record<string, VerbStat>,
  readings: {} as Record<string, UnitProgress>,
}

const DATA_KEYS = Object.keys(initial) as (keyof typeof initial)[]

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...initial,

      recordUnit(unitId, score, mistakes, correct) {
        const now = Date.now()
        set((s) => {
          const review = { ...s.review }
          for (const k of mistakes) review[k] = onMistake(now, false)
          // Réussir l'item dans l'unité ne retire pas une carte déjà en révision,
          // mais une carte « immédiate » (boîte 0) réussie passe en boîte 1.
          for (const k of correct) {
            const c = review[k]
            if (c && c.box === 0) review[k] = onSuccess(c, now) ?? c
          }
          return {
            units: { ...s.units, [unitId]: merge(s.units[unitId], score) },
            review,
            xp: s.xp + Math.round(score * 50) + 10,
            streak: bumpStreak(s.streak),
          }
        })
      },

      recordSection(key, score, mistakes) {
        const now = Date.now()
        set((s) => {
          const review = { ...s.review }
          for (const k of mistakes) review[k] = onMistake(now, false)
          return {
            sections: { ...s.sections, [key]: merge(s.sections[key], score) },
            review,
            xp: s.xp + Math.round(score * 80) + 10,
            streak: bumpStreak(s.streak),
          }
        })
      },

      recordReview(key, correct) {
        const now = Date.now()
        set((s) => {
          const review = { ...s.review }
          const card = review[key]
          if (correct) {
            const next = card ? onSuccess(card, now) : null
            if (next) review[key] = next
            else delete review[key]
          } else {
            review[key] = onMistake(now, true)
          }
          return { review, xp: s.xp + (correct ? 5 : 0), streak: bumpStreak(s.streak) }
        })
      },

      setPlacement(level, score) {
        set({ placement: { level, score, date: Date.now() }, currentLevel: level })
      },
      setLevel(level) {
        set({ currentLevel: level })
      },
      addXp(n) {
        set((s) => ({ xp: s.xp + n, streak: bumpStreak(s.streak) }))
      },

      setUiLang(uiLang) {
        set({ uiLang })
      },
      toggleVerb(base) {
        set((s) => ({
          masteredVerbs: s.masteredVerbs.includes(base)
            ? s.masteredVerbs.filter((b) => b !== base)
            : [...s.masteredVerbs, base],
        }))
      },
      setVerbsMastered(bases, mastered) {
        set((s) => {
          const set_ = new Set(s.masteredVerbs)
          for (const b of bases) {
            if (mastered) set_.add(b)
            else set_.delete(b)
          }
          return { masteredVerbs: [...set_] }
        })
      },
      recordVerb(base, correct) {
        const now = Date.now()
        set((s) => {
          const prev = s.verbStats[base] ?? { right: 0, wrong: 0, streak: 0, box: 0, due: now }
          let stat: VerbStat
          let mastered = s.masteredVerbs
          if (correct) {
            const box = Math.min(prev.box + 1, MAX_BOX)
            stat = { ...prev, right: prev.right + 1, streak: prev.streak + 1, box, due: now + INTERVALS[box] * DAY }
            if (stat.streak >= VERB_STREAK_TO_MASTER && !mastered.includes(base)) mastered = [...mastered, base]
          } else {
            // Une erreur : le verbe revient vite et repasse « à apprendre ».
            stat = { ...prev, wrong: prev.wrong + 1, streak: 0, box: 0, due: now }
            mastered = mastered.filter((b) => b !== base)
          }
          return { verbStats: { ...s.verbStats, [base]: stat }, masteredVerbs: mastered, xp: s.xp + (correct ? 3 : 0), streak: bumpStreak(s.streak) }
        })
      },
      recordReading(id, score) {
        set((s) => ({
          readings: { ...s.readings, [id]: merge(s.readings[id], score) },
          xp: s.xp + Math.round(score * 30) + 5,
          streak: bumpStreak(s.streak),
        }))
      },
      reset() {
        // La langue de l'interface est une préférence : elle est conservée.
        set((s) => ({ ...initial, uiLang: s.uiLang }))
      },
    }),
    {
      name: 'english-path-progress',
      version: 1,
      storage: createJSONStorage(() => appStorage),
      partialize: (s) => Object.fromEntries(DATA_KEYS.map((k) => [k, s[k]])) as Partial<ProgressState>,
    },
  ),
)

export function dueKeys(review: Record<string, ReviewCard>, now = Date.now()) {
  return Object.entries(review)
    .filter(([, c]) => isDue(c, now))
    .map(([k]) => k)
}

export const stars = (best: number | undefined) =>
  best === undefined ? 0 : best >= 0.9 ? 3 : best >= 0.7 ? 2 : best >= 0.4 ? 1 : 0

/** Une unité est « validée » à partir de 70 %. */
export const PASS = 0.7
export const isPassed = (p: UnitProgress | undefined) => (p?.best ?? 0) >= PASS

/**
 * Priorité d'un verbe pour le quiz « intelligent » (plus petit = plus urgent) :
 * verbes ratés et dus d'abord, puis jamais vus, puis les autres selon leur échéance.
 */
export function verbPriority(stat: VerbStat | undefined, now = Date.now()) {
  if (!stat) return 1
  const due = stat.due <= now
  const weak = stat.wrong - stat.right / 2
  if (due && stat.streak === 0) return -1 - weak
  if (due) return 0.5
  return 2 + (stat.due - now) / 86400000
}
