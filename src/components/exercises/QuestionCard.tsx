import { useState } from 'react'
import { expectedAnswer, type Question } from '../../engine/questions'
import { pick, useLang, useT } from '../../i18n'
import { Button, Card } from '../ui'
import { ChoiceInput } from './ChoiceInput'
import { GapInput } from './GapInput'
import { MatchInput } from './MatchInput'
import { OrderInput } from './OrderInput'
import { TextInput } from './TextInput'

interface Props {
  question: Question
  onNext: (correct: boolean, given: string) => void
}

/** Explication de la correction dans la langue de l'interface (rien si elle n'existe pas). */
function explanationOf(q: Question, lang: 'fr' | 'en') {
  if (!('item' in q)) return undefined
  return lang === 'en' ? (q.item.explainEn ?? q.item.explain) : q.item.explain
}

export function QuestionCard({ question, onNext }: Props) {
  const t = useT()
  const lang = useLang()
  const [result, setResult] = useState<{ correct: boolean; given: string } | null>(null)
  const answered = result !== null
  const submit = (correct: boolean, given: string) => setResult({ correct, given })
  const explain = explanationOf(question, lang)

  return (
    <Card>
      <div className="mb-4">
        <p className="font-semibold text-slate-700">{pick(lang, question.instruction)}</p>
        {lang === 'fr' && question.instruction.fr && <p className="text-sm text-slate-500">{question.instruction.en}</p>}
      </div>

      {question.kind === 'gap' && <GapInput item={question.item} disabled={answered} onSubmit={submit} />}
      {question.kind === 'choice' && <ChoiceInput item={question.item} disabled={answered} onSubmit={submit} />}
      {question.kind === 'order' && <OrderInput item={question.item} disabled={answered} onSubmit={submit} />}
      {(question.kind === 'correct' || question.kind === 'transform' || question.kind === 'translate') && (
        <TextInput kind={question.kind} item={question.item} disabled={answered} onSubmit={submit} />
      )}
      {question.kind === 'match' && <MatchInput pairs={question.pairs} disabled={answered} onSubmit={submit} />}

      {result && (
        <div
          className={`mt-5 rounded-xl p-4 ${result.correct ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}
          role="status"
        >
          <p className="font-bold">{result.correct ? t('q.right') : t('q.wrong')}</p>
          {!result.correct && question.kind !== 'choice' && (
            <p className="mt-1">
              {t('q.expected')} <strong>{expectedAnswer(question)}</strong>
            </p>
          )}
          {explain && <p className="mt-1 text-sm opacity-90">{explain}</p>}
          <Button className="mt-3" autoFocus onClick={() => onNext(result.correct, result.given)}>
            {t('q.continue')}
          </Button>
        </div>
      )}
    </Card>
  )
}
