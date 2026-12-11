import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PLACEMENT, placementLevel } from '../content/placement'
import type { LevelId } from '../content/schema'
import { LEVELS } from '../content/syllabus'
import { ChoiceInput } from '../components/exercises/ChoiceInput'
import { Button, Card, ProgressBar } from '../components/ui'
import { useProgress } from '../store/progress'
import { useT } from '../i18n'

const zero = (): Record<LevelId, number> => ({ A: 0, B: 0, C: 0 })

export function PlacementPage() {
  const t = useT()
  const [index, setIndex] = useState(-1)
  const [correct, setCorrect] = useState(zero)
  const [answered, setAnswered] = useState(false)
  const setPlacement = useProgress((s) => s.setPlacement)

  if (index < 0) {
    return (
      <Card className="text-center">
        <h1 className="text-2xl font-extrabold">{t('home.placement')}</h1>
        <p className="mt-2 text-slate-600">{t('placement.intro', { n: PLACEMENT.length })}</p>
        <Button className="mt-4" onClick={() => setIndex(0)}>
          {t('placement.start')}
        </Button>
      </Card>
    )
  }

  if (index >= PLACEMENT.length) {
    const totals = zero()
    PLACEMENT.forEach((q) => totals[q.level]++)
    const level = placementLevel(correct, totals)
    const score = (correct.A + correct.B + correct.C) / PLACEMENT.length
    return (
      <Card className="text-center">
        <p className="text-sm text-slate-500">{t('placement.result')}</p>
        <p className="text-5xl font-extrabold text-indigo-600">{level}</p>
        <p className="text-slate-600">
          {LEVELS[level].name} · {LEVELS[level].cefr}
        </p>
        <div className="mx-auto mt-4 max-w-xs space-y-1 text-left text-sm">
          {(['A', 'B', 'C'] as const).map((l) => (
            <p key={l}>{t('placement.levelScore', { level: l, c: correct[l], t: totals[l] })}</p>
          ))}
        </div>
        <Link to={`/level/${level}`} onClick={() => setPlacement(level, score)}>
          <Button className="mt-5">{t('placement.go', { level })}</Button>
        </Link>
      </Card>
    )
  }

  const q = PLACEMENT[index]
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <ProgressBar value={index / PLACEMENT.length} />
        <span className="text-sm text-slate-500">
          {index + 1}/{PLACEMENT.length}
        </span>
      </div>
      <Card>
        <p className="mb-3 font-semibold text-slate-700">{t('q.choose')}</p>
        <ChoiceInput
          key={index}
          item={q}
          disabled={answered}
          onSubmit={(ok) => {
            setAnswered(true)
            if (ok) setCorrect((c) => ({ ...c, [q.level]: c[q.level] + 1 }))
          }}
        />
        {answered && (
          <Button
            className="mt-4"
            autoFocus
            onClick={() => {
              setAnswered(false)
              setIndex(index + 1)
            }}
          >
            {t('placement.next')}
          </Button>
        )}
      </Card>
    </div>
  )
}
