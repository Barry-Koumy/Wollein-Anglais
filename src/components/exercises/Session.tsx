import { useState, type ReactNode } from 'react'
import { expectedAnswer, type Question } from '../../engine/questions'
import { useT } from '../../i18n'
import { Button, Card, ProgressBar } from '../ui'
import { QuestionCard } from './QuestionCard'

export interface SessionResult {
  score: number
  correct: string[]
  mistakes: string[]
}

interface Props {
  questions: Question[]
  /** Appelé une fois à la fin du premier passage (enregistrement de la progression). */
  onFinish: (r: SessionResult) => void
  /** Boutons de l'écran final. */
  endActions: ReactNode
  /** Appelé après chaque réponse du premier passage (révision espacée). */
  onAnswer?: (key: string, correct: boolean) => void
  /** Afficher la phrase « erreurs ajoutées aux révisions ». */
  addsToReview?: boolean
}

interface Mistake {
  q: Question
  given: string
}

export function Session({ questions, onFinish, endActions, onAnswer, addsToReview = true }: Props) {
  const t = useT()
  const [round, setRound] = useState<Question[]>(questions)
  const [retry, setRetry] = useState(false) // 2e passage sur les erreurs, non compté
  const [index, setIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [correctKeys, setCorrectKeys] = useState<string[]>([])
  const [mistakes, setMistakes] = useState<Mistake[]>([])

  if (questions.length === 0) return <Card>{t('q.none')}</Card>

  if (index >= round.length) {
    const score = correct / round.length
    const level = score >= 0.9 ? 3 : score >= 0.7 ? 2 : score >= 0.4 ? 1 : 0
    return (
      <div className="space-y-4">
        <Card className="text-center">
          <p className="text-5xl">{['📚', '💪', '🎉', '🏆'][level]}</p>
          <p className="mt-3 text-2xl font-bold">
            {correct} / {round.length}
          </p>
          <p className="text-slate-600">{t(`q.end.${level}` as 'q.end.0')}</p>
          {!retry && addsToReview && mistakes.length > 0 && (
            <p className="mt-2 text-sm text-slate-500">{t('q.mistakesAdded', { n: mistakes.length })}</p>
          )}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {mistakes.length > 0 && (
              <Button
                variant="soft"
                onClick={() => {
                  setRound(mistakes.map((m) => m.q))
                  setRetry(true)
                  setIndex(0)
                  setCorrect(0)
                  setMistakes([])
                }}
              >
                {t('q.retryMistakes', { n: mistakes.length })}
              </Button>
            )}
            {endActions}
          </div>
        </Card>

        {mistakes.length > 0 && (
          <Card>
            <h3 className="mb-3 font-bold">{t('q.mistakesTitle')}</h3>
            <ul className="space-y-3">
              {mistakes.map(({ q, given }, i) => (
                <li key={i} className="border-l-4 border-rose-300 pl-3 text-sm">
                  <p className="text-slate-500">
                    {t('q.yourAnswer')} <span className="text-rose-700 line-through">{given}</span>
                  </p>
                  <p>
                    {t('q.expected')} <strong className="text-emerald-700">{expectedAnswer(q)}</strong>
                  </p>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    )
  }

  const q = round[index]
  const next = (ok: boolean, given: string) => {
    const c = correct + (ok ? 1 : 0)
    const m = ok ? mistakes : [...mistakes, { q, given }]
    const ck = ok ? [...correctKeys, q.key] : correctKeys
    setCorrect(c)
    setMistakes(m)
    setCorrectKeys(ck)
    if (!retry) {
      onAnswer?.(q.key, ok)
      if (index + 1 >= round.length) {
        onFinish({ score: c / round.length, correct: ck, mistakes: m.map((x) => x.q.key) })
      }
    }
    setIndex(index + 1)
  }

  return (
    <div>
      {retry && <p className="mb-2 text-sm text-amber-700">{t('q.retryRound')}</p>}
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={index / round.length} />
        <span className="text-sm whitespace-nowrap text-slate-500">
          {index + 1} / {round.length}
        </span>
      </div>
      <QuestionCard key={`${retry}-${q.key}-${index}`} question={q} onNext={next} />
    </div>
  )
}

export function RestartButton({ onClick }: { onClick: () => void }) {
  const t = useT()
  return (
    <Button variant="ghost" onClick={onClick}>
      {t('q.restart')}
    </Button>
  )
}
