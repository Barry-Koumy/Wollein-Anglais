import { useMemo, useState } from 'react'
import { shuffle } from '../../engine/questions'
import { Button } from '../ui'
import { useT } from '../../i18n'

interface Props {
  pairs: [string, string][]
  disabled: boolean
  onSubmit: (correct: boolean, given: string) => void
}

/** Associer chaque élément de gauche à un élément de droite. */
export function MatchInput({ pairs, disabled, onSubmit }: Props) {
  const t = useT()
  const rights = useMemo(() => shuffle(pairs.map((p, i) => ({ text: p[1], i }))), [pairs])
  const [selected, setSelected] = useState<number | null>(null) // index gauche
  const [links, setLinks] = useState<Record<number, number>>({}) // gauche -> index droit d'origine
  const [checked, setChecked] = useState(false)
  const usedRights = new Set(Object.values(links))

  const pickRight = (ri: number) => {
    if (selected === null) return
    setLinks((l) => {
      const next = Object.fromEntries(Object.entries(l).filter(([, r]) => r !== ri))
      return { ...next, [selected]: ri }
    })
    setSelected(null)
  }

  const done = Object.keys(links).length === pairs.length
  // Correct si la paire choisie a le même élément de gauche (gère les doublons, ex. « make » deux fois).
  const isRight = (left: number) => links[left] !== undefined && pairs[links[left]][0] === pairs[left][0]
  const color = (left: number) =>
    !checked ? '' : isRight(left) ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50'

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-2">
          {pairs.map(([l], i) => (
            <button
              key={i}
              type="button"
              disabled={disabled || checked}
              onClick={() => setSelected(i)}
              className={`rounded-xl border-2 px-3 py-2 text-left ${selected === i ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300'} ${color(i)}`}
            >
              {l}
              {links[i] !== undefined && <span className="mt-1 block text-sm text-indigo-700">→ {pairs[links[i]][1]}</span>}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {rights.map((r) => (
            <button
              key={r.i}
              type="button"
              disabled={disabled || checked || selected === null}
              onClick={() => pickRight(r.i)}
              className={`rounded-xl border-2 px-3 py-2 text-left ${usedRights.has(r.i) ? 'border-slate-200 text-slate-400' : 'border-slate-300'} disabled:cursor-default`}
            >
              {r.text}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-500">{t('q.matchHelp')}</p>
      {!disabled && !checked && (
        <Button
          className="mt-4"
          disabled={!done}
          onClick={() => {
            setChecked(true)
            const correct = pairs.every((_, i) => isRight(i))
            onSubmit(correct, pairs.map(([l], i) => `${l} → ${pairs[links[i]]?.[1]}`).join(' · '))
          }}
        >
          {t('q.check')}
        </Button>
      )}
    </div>
  )
}
