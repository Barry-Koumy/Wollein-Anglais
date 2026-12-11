/** Répétition espacée (boîtes de Leitner). */

export interface ReviewCard {
  box: number // 0 = à revoir tout de suite, 1..4 = intervalles croissants
  due: number // timestamp (ms)
}

export const DAY = 24 * 60 * 60 * 1000
/** Intervalle (jours) appliqué quand on passe dans la boîte n. */
export const INTERVALS = [0, 1, 3, 7, 14]
export const MAX_BOX = INTERVALS.length - 1

/** Erreur dans une unité ou en révision : la carte repart du début. */
export function onMistake(now: number, fromReview: boolean): ReviewCard {
  // Une erreur faite en révision revient demain, pour ne pas boucler dans la même session.
  return fromReview ? { box: 1, due: now + INTERVALS[1] * DAY } : { box: 0, due: now }
}

/** Bonne réponse en révision : boîte suivante, ou `null` si la carte est acquise. */
export function onSuccess(card: ReviewCard, now: number): ReviewCard | null {
  const box = card.box + 1
  if (box > MAX_BOX) return null
  return { box, due: now + INTERVALS[box] * DAY }
}

export function isDue(card: ReviewCard, now: number) {
  return card.due <= now
}
