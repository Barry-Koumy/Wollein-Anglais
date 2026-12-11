import { useState } from 'react'
import type { TextItem } from '../../content/schema'
import { checkText } from '../../engine/questions'
import { useT } from '../../i18n'
import { Button, inputClass } from '../ui'
import type { InputProps } from './types'

export function TextInput({
  item,
  disabled,
  onSubmit,
  kind,
}: InputProps<TextItem> & { kind: 'correct' | 'transform' | 'translate' }) {
  const t = useT()
  const [value, setValue] = useState(kind === 'correct' ? item.prompt : '')
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (value.trim()) onSubmit(checkText(item, value), value)
      }}
    >
      <p className={`mb-3 text-lg ${kind === 'translate' ? 'italic' : ''}`}>
        {kind === 'correct' && <span className="mr-2 text-rose-500">✗</span>}
        {item.prompt}
      </p>
      <input
        autoFocus
        autoCapitalize="off"
        autoComplete="off"
        spellCheck={false}
        disabled={disabled}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={kind === 'translate' ? t('q.typeEnglish') : t('q.typeSentence')}
        className={inputClass}
      />
      {!disabled && (
        <Button className="mt-4" disabled={!value.trim()}>
          {t('q.check')}
        </Button>
      )}
    </form>
  )
}
