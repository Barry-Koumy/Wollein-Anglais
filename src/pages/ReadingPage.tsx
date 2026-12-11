import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { readingsFor, useReading, type ReadingMeta } from '../content/reading'
import { LEVELS } from '../content/syllabus'
import { parseLevel } from '../content/schema'
import type { Question } from '../engine/questions'
import { RestartButton, Session } from '../components/exercises/Session'
import { Button, Card, Loading, Stars } from '../components/ui'
import { useLang, useT } from '../i18n'
import { stars, useProgress } from '../store/progress'

/**
 * Liste des textes d'un niveau. Le niveau est dans l'URL (`/reading?level=B`) :
 * en revenant d'un texte, on retrouve le même onglet.
 * Les textes non lus d'abord ; les textes déjà lus sont repliés en bas.
 */
export function ReadingListPage() {
  const t = useT()
  const current = useProgress((s) => s.currentLevel)
  const readings = useProgress((s) => s.readings)
  const [params, setParams] = useSearchParams()
  const level = parseLevel(params.get('level') ?? undefined, current)
  const showRead = params.get('read') === '1'
  const texts = readingsFor(level)

  const setLevel = (l: string) => setParams({ level: l }, { replace: true })
  const toggleRead = (open: boolean) => setParams(open ? { level, read: '1' } : { level }, { replace: true })

  const unread = texts.filter((r) => !readings[r.id])
  const read = texts.filter((r) => readings[r.id]).sort((a, b) => (readings[b.id]?.last ?? 0) - (readings[a.id]?.last ?? 0))

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-3xl font-extrabold">{t('reading.title')}</h1>
        <p className="text-slate-600">{t('reading.desc')}</p>
      </header>
      <div className="flex gap-2">
        {Object.values(LEVELS).map((l) => (
          <button
            key={l.id}
            onClick={() => setLevel(l.id)}
            className={`rounded-full px-4 py-1.5 font-semibold ${l.id === level ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'}`}
          >
            {l.id} <span className="text-xs font-normal opacity-80">{l.cefr}</span>
          </button>
        ))}
      </div>

      {texts.length === 0 ? (
        <Card>{t('reading.none')}</Card>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex-1 text-sm text-slate-500">{t('reading.progress', { done: read.length, total: texts.length })}</span>
            {unread[0] && (
              <Link to={`/reading/${unread[0].id}`} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
                {t('reading.nextUnread')}
              </Link>
            )}
            {read.length > 0 && (
              <button
                onClick={() => {
                  toggleRead(true)
                  setTimeout(() => document.getElementById('read-texts')?.scrollIntoView({ behavior: 'smooth' }), 0)
                }}
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200"
              >
                ✓ {t('reading.seeRead', { n: read.length })}
              </button>
            )}
          </div>

          <div className="grid gap-3">
            {unread.map((r) => (
              <ReadingCard key={r.id} r={r} />
            ))}
            {unread.length === 0 && <Card className="text-center text-emerald-700">{t('reading.allRead')}</Card>}
          </div>

          {read.length > 0 && (
            <div id="read-texts" className="scroll-mt-4 space-y-3">
              <button
                onClick={() => toggleRead(!showRead)}
                className="flex w-full items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 font-semibold text-emerald-800 ring-1 ring-emerald-200"
              >
                <span>✓ {t('reading.seeRead', { n: read.length })}</span>
                <span>{showRead ? '▲' : '▼'}</span>
              </button>
              {showRead && read.map((r) => <ReadingCard key={r.id} r={r} />)}
            </div>
          )}
        </>
      )}
    </div>
  )
}

function ReadingCard({ r }: { r: ReadingMeta }) {
  const t = useT()
  const lang = useLang()
  const p = useProgress((s) => s.readings[r.id])
  return (
    <Link to={`/reading/${r.id}`}>
      <Card className={`hover:border-indigo-300 ${p ? 'opacity-80' : ''}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-lg font-bold">{r.title}</p>
            {lang === 'fr' && r.titleFr && <p className="text-sm text-slate-500">{r.titleFr}</p>}
          </div>
          {p ? (
            <Stars n={stars(p.best)} />
          ) : (
            <span className="text-xs whitespace-nowrap text-slate-400">{t('reading.questions', { n: r.n })}</span>
          )}
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{r.teaser}</p>
        {p && <p className="mt-1 text-xs font-semibold text-emerald-700">{t('reading.read', { score: Math.round(p.best * 100) })}</p>}
      </Card>
    </Link>
  )
}

export function ReadingPage() {
  const t = useT()
  const lang = useLang()
  const { id = '' } = useParams()
  const { reading, loading } = useReading(id)
  const readings = useProgress((s) => s.readings)
  const recordReading = useProgress((s) => s.recordReading)
  const [tab, setTab] = useState<'text' | 'questions'>('text')
  const [run, setRun] = useState(0)

  const questions: Question[] = useMemo(
    () =>
      reading
        ? reading.questions.map((item, i) => ({
            key: `reading:${reading.id}#${i}`,
            kind: 'choice' as const,
            instruction: { en: 'Choose the correct answer.', fr: lang === 'fr' && reading.level === 'A' ? 'Choisis la bonne réponse.' : undefined },
            item,
          }))
        : [],
    [reading, lang],
  )

  if (loading) return <Loading />
  if (!reading) return <Card>{t('reading.notFound')}</Card>
  const back = `/reading?level=${reading.level}`
  const nextUnread = readingsFor(reading.level).find((r) => r.id !== reading.id && !readings[r.id])

  return (
    <div className="space-y-5">
      <Link to={back} className="text-sm text-indigo-600">
        {t('reading.back')}
      </Link>
      <header>
        <p className="text-sm text-slate-500">
          {LEVELS[reading.level].name} · {LEVELS[reading.level].cefr}
        </p>
        <h1 className="text-2xl font-extrabold">{reading.title}</h1>
        {lang === 'fr' && reading.titleFr && <p className="text-slate-500">{reading.titleFr}</p>}
      </header>

      {tab === 'text' ? (
        <>
          <Card className="space-y-4 text-lg leading-relaxed">
            {reading.text.split(/\n\s*\n/).map((para, i) => (
              <p key={i} className="whitespace-pre-line">
                {para}
              </p>
            ))}
          </Card>
          {reading.glossary && lang === 'fr' && (
            <Card>
              <h2 className="mb-2 font-bold">{t('reading.glossary')}</h2>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                {reading.glossary.map(([w, tr]) => (
                  <div key={w} className="contents">
                    <dt className="font-semibold">{w}</dt>
                    <dd className="text-slate-600">{tr}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          )}
          <Button className="w-full" onClick={() => setTab('questions')}>
            {t('reading.toQuestions')}
          </Button>
        </>
      ) : (
        <Session
          key={`${reading.id}-${run}`}
          questions={questions}
          addsToReview={false}
          onFinish={(r) => recordReading(reading.id, r.score)}
          endActions={
            <>
              <RestartButton onClick={() => setRun((n) => n + 1)} />
              <Button variant="ghost" onClick={() => setTab('text')}>
                {t('reading.reread')}
              </Button>
              {nextUnread && (
                <Link
                  to={`/reading/${nextUnread.id}`}
                  replace
                  onClick={() => {
                    setTab('text')
                    setRun(0)
                  }}
                >
                  <Button>{t('reading.nextUnread')}</Button>
                </Link>
              )}
            </>
          }
        />
      )}
    </div>
  )
}
