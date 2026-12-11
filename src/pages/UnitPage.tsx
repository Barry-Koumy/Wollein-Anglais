import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { availableId, useUnit } from '../content'
import type { LessonBlock } from '../content/schema'
import { unitQuestions } from '../engine/questions'
import { Session, RestartButton } from '../components/exercises/Session'
import { Button, Card, Loading, Stars } from '../components/ui'
import { stars, useProgress } from '../store/progress'
import { pick, useLang, useT } from '../i18n'

function Lesson({ blocks }: { blocks: LessonBlock[] }) {
  const lang = useLang()
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        const table = lang === 'en' ? (b.tableEn ?? b.table) : b.table
        return (
        <Card key={i}>
          <h3 className="mb-2 text-lg font-bold text-indigo-700">{lang === 'en' ? (b.titleEn ?? b.title) : b.title}</h3>
          {lang === 'fr' && b.fr && <p className="mb-2 whitespace-pre-line">{b.fr}</p>}
          <p className={`whitespace-pre-line ${lang === 'fr' && b.fr ? 'rounded-lg bg-slate-50 p-3 text-sm text-slate-600' : ''}`}>
            {lang === 'fr' && b.fr && <span className="mr-1 font-semibold">🇬🇧</span>}
            {b.en}
          </p>
          {table && (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    {table[0].map((h, j) => (
                      <th key={j} className="border-b-2 border-indigo-200 px-2 py-1.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.slice(1).map((row, r) => (
                    <tr key={r} className="odd:bg-slate-50">
                      {row.map((c, j) => (
                        <td key={j} className="px-2 py-1.5">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {b.examples && b.examples.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {b.examples.map((e, j) => (
                <li key={j} className="border-l-4 border-indigo-200 pl-3">
                  <span className="font-medium">{e.en}</span>
                  {lang === 'fr' && e.fr && <span className="block text-sm text-slate-500">{e.fr}</span>}
                </li>
              ))}
            </ul>
          )}
        </Card>
        )
      })}
    </div>
  )
}

export function UnitPage() {
  const t = useT()
  const lang = useLang()
  const { id = '' } = useParams()
  const { unit, loading } = useUnit(id)
  const [tab, setTab] = useState<'lesson' | 'practice'>('lesson')
  const [run, setRun] = useState(0)
  const progress = useProgress((s) => s.units[id])
  const recordUnit = useProgress((s) => s.recordUnit)
  const questions = useMemo(() => (unit ? unitQuestions(unit) : []), [unit])

  if (loading) return <Loading />
  if (!unit) {
    return (
      <Card>
        {t('unit.unavailable')}{' '}
        <Link to="/" className="text-indigo-600">
          {t('unit.back')}
        </Link>
      </Card>
    )
  }
  const nextUnit = availableId(unit.level, unit.number + 1)

  return (
    <div className="space-y-5">
      <Link to={`/level/${unit.level}`} className="text-sm text-indigo-600">
        {t('level.back', { level: unit.level })}
      </Link>
      <header>
        <p className="text-sm text-slate-500">
          {t('unit.number', { n: unit.number })} · <Stars n={stars(progress?.best)} />
          {progress && ` · ${t('unit.best', { score: Math.round(progress.best * 100) })}`}
        </p>
        <h1 className="text-2xl font-extrabold">{lang === 'en' ? (unit.titleEn ?? unit.title) : unit.title}</h1>
        <p className="text-slate-600">{pick(lang, unit.summary)}</p>
      </header>

      <div className="flex gap-1 rounded-xl bg-slate-200/60 p-1">
        {(
          [
            ['lesson', t('unit.lesson')],
            ['practice', t('unit.practice', { n: questions.length })],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`flex-1 rounded-lg py-2 font-semibold ${tab === k ? 'bg-white shadow-sm' : 'text-slate-500'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'lesson' ? (
        <>
          <Lesson blocks={unit.lesson} />
          <Button className="w-full" onClick={() => setTab('practice')}>
            {t('unit.toPractice')}
          </Button>
        </>
      ) : (
        <Session
          key={run}
          questions={questions}
          onFinish={(r) => recordUnit(unit.id, r.score, r.mistakes, r.correct)}
          endActions={
            <>
              <RestartButton onClick={() => setRun((n) => n + 1)} />
              <Button variant="ghost" onClick={() => setTab('lesson')}>
                {t('unit.reread')}
              </Button>
              {nextUnit && (
                <Link to={`/unit/${nextUnit}`} onClick={() => setTab('lesson')}>
                  <Button>{t('unit.next')}</Button>
                </Link>
              )}
            </>
          }
        />
      )}
    </div>
  )
}
