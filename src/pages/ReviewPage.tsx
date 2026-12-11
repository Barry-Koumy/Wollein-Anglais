import { useState } from 'react'
import { Link } from 'react-router-dom'
import { loadUnits } from '../content'
import { questionByKey, shuffle, unitIdOfKey, type Question } from '../engine/questions'
import { Session } from '../components/exercises/Session'
import { Button, Card, Loading } from '../components/ui'
import { dueKeys, useProgress } from '../store/progress'
import { useT } from '../i18n'

const SIZE = 20

export function ReviewPage() {
  const t = useT()
  const level = useProgress((s) => s.currentLevel)
  const review = useProgress((s) => s.review)
  const recordReview = useProgress((s) => s.recordReview)
  const [session, setSession] = useState(0)
  // null = pas de session ; [] = chargement ; sinon questions figées pour la session.
  const [questions, setQuestions] = useState<Question[] | null>(null)

  const due = dueKeys(review).length
  const total = Object.keys(review).length

  const start = async () => {
    setQuestions([])
    const keys = shuffle(dueKeys(useProgress.getState().review)).slice(0, SIZE * 2)
    // On charge seulement les unités concernées par les questions dues.
    await loadUnits(keys.map(unitIdOfKey))
    const qs = keys.map(questionByKey).filter((q): q is Question => !!q)
    setSession((n) => n + 1)
    setQuestions(qs.slice(0, SIZE))
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-3xl font-extrabold">{t('review.title')}</h1>
        <p className="text-slate-600">{t('review.desc')}</p>
      </header>
      {questions === null ? (
        <Card className="text-center">
          <p className="text-4xl font-bold">{due}</p>
          <p className="text-slate-600">{t('review.due', { total })}</p>
          {due > 0 ? (
            <Button className="mt-4" onClick={() => void start()}>
              {t('review.start', { n: Math.min(due, SIZE) })}
            </Button>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              {t('review.empty')}{' '}
              <Link to={`/level/${level}`} className="text-indigo-600">
                {t('review.doUnit')}
              </Link>
            </p>
          )}
        </Card>
      ) : questions.length === 0 ? (
        <Loading />
      ) : (
        <Session
          key={session}
          questions={questions}
          onAnswer={recordReview}
          onFinish={() => {}}
          addsToReview={false}
          endActions={<Button onClick={() => setQuestions(null)}>{t('review.finish')}</Button>}
        />
      )}
    </div>
  )
}
