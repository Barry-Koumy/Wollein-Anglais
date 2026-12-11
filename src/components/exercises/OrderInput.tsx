import { useMemo, useState } from 'react'
import type { OrderItem } from '../../content/schema'
import { checkOrder, shuffledWords } from '../../engine/questions'
import { Button } from '../ui'
import { useLang, useT } from '../../i18n'
import type { InputProps } from './types'

export function OrderInput({ item, disabled, onSubmit }: InputProps<OrderItem>) {
  const t = useT()
  const lang = useLang()
  const pool = useMemo(() => shuffledWords(item.words), [item])
  const [chosen, setChosen] = useState<number[]>([]) // indices dans pool
  const sentence = chosen.map((i) => pool[i]).join(' ')

  return (
    <div>
      {lang === 'fr' && item.fr && <p className="mb-3 text-slate-500 italic">« {item.fr} »</p>}
      <div className="mb-4 flex min-h-14 flex-wrap gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-2">
        {chosen.map((idx, pos) => (
          <button
            key={pos}
            type="button"
            disabled={disabled}
            onClick={() => setChosen((c) => c.filter((_, j) => j !== pos))}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-white"
          >
            {pool[idx]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {pool.map((w, i) =>
          chosen.includes(i) ? (
            <span key={i} className="rounded-lg border border-transparent bg-slate-100 px-3 py-1.5 text-transparent select-none">
              {w}
            </span>
          ) : (
            <button
              key={i}
              type="button"
              disabled={disabled}
              onClick={() => setChosen((c) => [...c, i])}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 hover:border-indigo-400"
            >
              {w}
            </button>
          ),
        )}
      </div>
      {!disabled && (
        <div className="mt-4 flex gap-2">
          <Button disabled={chosen.length !== pool.length} onClick={() => onSubmit(checkOrder(item, sentence), sentence)}>
            {t('q.check')}
          </Button>
          <Button variant="ghost" onClick={() => setChosen([])} disabled={!chosen.length}>
            {t('q.clear')}
          </Button>
        </div>
      )}
    </div>
  )
}
