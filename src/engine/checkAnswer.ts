/**
 * Vérification tolérante des réponses écrites :
 * casse, espaces, ponctuation finale, apostrophes typographiques et
 * formes contractées / non contractées (I'm = I am, don't = do not…).
 */

const SUBJECT_S = ['he', 'she', 'it', 'that', 'there', 'what', 'who', 'where', 'how', 'here', 'when', 'why', 'this']

const NEGATIVES: Record<string, string[]> = {
  "can't": ['cannot', 'can not'],
  "won't": ['will not'],
  "shan't": ['shall not'],
  "ain't": ['am not', 'is not', 'are not'],
  // Formes qui n'existent pas : elles ne doivent pas valoir « am not », « will not »…
  "amn't": ["amn't"],
  "willn't": ["willn't"],
  "shalln't": ["shalln't"],
}

/** Nettoie une chaîne sans toucher aux contractions. */
export function clean(s: string): string {
  return s
    .toLowerCase()
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,!?;:"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Renvoie toutes les formes développées possibles d'une phrase nettoyée. */
export function expansions(sentence: string): Set<string> {
  let variants = ['']
  const words = sentence.split(' ').filter(Boolean)
  for (const w of words) {
    const options = expandWord(w)
    const next: string[] = []
    for (const v of variants) for (const o of options) next.push(v ? `${v} ${o}` : o)
    // Garde-fou contre l'explosion combinatoire
    variants = next.slice(0, 64)
  }
  return new Set(variants)
}

function expandWord(w: string): string[] {
  if (/^'/.test(w)) return [w] // contraction isolée (ex. « 've » dans un trou)
  if (NEGATIVES[w]) return NEGATIVES[w]
  if (w.endsWith("n't")) return [`${w.slice(0, -3)} not`]
  if (w === "let's") return ['let us', "let's"]
  if (w.endsWith("'m")) return [`${w.slice(0, -2)} am`]
  if (w.endsWith("'re")) return [`${w.slice(0, -3)} are`]
  if (w.endsWith("'ve")) return [`${w.slice(0, -3)} have`]
  if (w.endsWith("'ll")) return [`${w.slice(0, -3)} will`]
  if (w.endsWith("'d")) {
    const b = w.slice(0, -2)
    return [`${b} would`, `${b} had`]
  }
  if (w.endsWith("'s")) {
    const b = w.slice(0, -2)
    // 's après un pronom = is / has ; après un nom, cela peut aussi être un possessif
    if (SUBJECT_S.includes(b)) return [`${b} is`, `${b} has`]
    return [w, `${b} is`, `${b} has`]
  }
  return [w]
}

export function matches(given: string, accepted: string[]): boolean {
  const g = clean(given)
  if (!g) return false
  const gx = expansions(g)
  for (const a of accepted) {
    const ca = clean(a)
    if (ca === g) return true
    for (const v of expansions(ca)) if (gx.has(v)) return true
  }
  return false
}
