import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { loadUnits, sectionUnitIds } from '../content'
import { parseLevel } from '../content/schema'
import { LEVELS } from '../content/syllabus'
import { shuffle, unitQuestions, type Question } from '../engine/questions'
import { RestartButton, Session } from '../components/exercises/Session'
import { Card, Loading } from '../components/ui'
import { useProgress } from '../store/progress'
import { useLang, useT } from '../i18n'

const SIZE = 15

export function SectionTestPage() {
  const t = useT()
  const lang = useLang()
  const params = useParams()
  const level = parseLevel(params.level)
  const section = LEVELS[level].sections.find((s) => s.id === params.sectionId)
  const [run, setRun] = useState(0)
  const recordSection = useProgress((s) => s.recordSection)

  const [questions, setQuestions] = useState<{ run: number; list: Question[] } | null>(null)

  useEffect(() => {
    if (!section) return
    let alive = true
    // Les unités de la section sont chargées à la demande. `run` relance un nouveau tirage.
    void loadUnits(sectionUnitIds(level, section.id)).then((units) => {
      // Équilibre entre les unités : on tire à tour de rôle dans chaque unité.
      const pools = units.map((u) => shuffle(unitQuestions(u).filter((q) => q.kind !== 'match')))
      const out: Question[] = []
      while (out.length < SIZE && pools.some((p) => p.length)) {
        for (const p of shuffle(pools)) {
          const q = p.pop()
          if (q && out.length < SIZE) out.push(q)
        }
      }
      if (alive) setQuestions({ run, list: shuffle(out) })
    })
    return () => {
      alive = false
    }
  }, [level, section, run])

  if (!section) return <Card>{t('section.notFound')}</Card>

  return (
    <div className="space-y-5">
      <Link to={`/level/${level}`} className="text-sm text-indigo-600">
        {t('level.back', { level })}
      </Link>
      <header>
        <p className="text-sm text-slate-500">{t('section.label')}</p>
        <h1 className="text-2xl font-extrabold">{lang === 'en' ? section.titleEn : section.title}</h1>
        <p className="text-slate-600">{t('section.desc')}</p>
      </header>
      {!questions || questions.run !== run ? (
        <Loading />
      ) : (
      <Session
        key={run}
        questions={questions.list}
        onFinish={(r) => recordSection(`${level}:${section.id}`, r.score, r.mistakes)}
        endActions={<RestartButton onClick={() => setRun((n) => n + 1)} />}
      />
      )}
    </div>
  )
}
