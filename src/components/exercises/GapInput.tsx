import { Fragment, useState } from 'react'
import type { GapItem } from '../../content/schema'
import { checkGap } from '../../engine/questions'
import { Button } from '../ui'
import { useT } from '../../i18n'
import type { InputProps } from './types'

export function GapInput({ item, disabled, onSubmit }: InputProps<GapItem>) {
  const t = useT()
  const parts = item.prompt.split('___')
  const [values, setValues] = useState<string[]>(() => item.blanks.map(() => ''))
  const ready = values.every((v) => v.trim())
  const submit = () => ready && onSubmit(checkGap(item, values), values.join(' / '))

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
    >
      <p className="text-lg leading-loose">
        {parts.map((p, i) => (
          <Fragment key={i}>
            {p}
            {i < parts.length - 1 && (
              <input
                autoFocus={i === 0}
                autoCapitalize="off"
                autoComplete="off"
                spellCheck={false}
                disabled={disabled}
                value={values[i]}
                onChange={(e) => setValues((v) => v.map((x, j) => (j === i ? e.target.value : x)))}
                className="mx-1 inline-block w-36 border-b-2 border-indigo-400 bg-indigo-50/50 px-1 text-center outline-none focus:border-indigo-600 disabled:border-slate-300"
              />
            )}
          </Fragment>
        ))}
      </p>
      {item.hint && <p className="mt-1 text-sm text-slate-500">{t('q.hint')} {item.hint}</p>}
      {!disabled && (
        <Button className="mt-4" disabled={!ready}>
          {t('q.check')}
        </Button>
      )}
    </form>
  )
}
