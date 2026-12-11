import { useMemo, useState } from 'react'
import type { ChoiceItem } from '../../content/schema'
import { shuffle } from '../../engine/questions'
import type { InputProps } from './types'

/** QCM : l'ordre des options est mélangé à chaque affichage. */
export function ChoiceInput({
  item,
  disabled,
  onSubmit,
  keepOrder,
  hidePrompt,
}: InputProps<ChoiceItem> & { keepOrder?: boolean; hidePrompt?: boolean }) {
  const order = useMemo(() => (keepOrder ? item.options.map((_, i) => i) : shuffle(item.options.map((_, i) => i))), [item, keepOrder])
  const [picked, setPicked] = useState<number | null>(null)
  return (
    <div>
      {!hidePrompt && <p className="mb-4 text-lg">{item.prompt}</p>}
      <div className="grid gap-2 sm:grid-cols-2">
        {order.map((i) => {
          const o = item.options[i]
          const state =
            picked === null
              ? 'border-slate-300 hover:border-indigo-400 hover:bg-indigo-50'
              : i === item.answer
                ? 'border-emerald-500 bg-emerald-50'
                : i === picked
                  ? 'border-rose-500 bg-rose-50'
                  : 'border-slate-200 opacity-60'
          return (
            <button
              key={i}
              type="button"
              disabled={disabled || picked !== null}
              onClick={() => {
                setPicked(i)
                onSubmit(i === item.answer, o)
              }}
              className={`rounded-xl border-2 px-4 py-3 text-left text-base transition-colors ${state}`}
            >
              {o}
            </button>
          )
        })}
      </div>
    </div>
  )
}
