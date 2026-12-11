import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { availableId, sectionUnitIds } from '../content'
import { parseLevel, unitId } from '../content/schema'
import { LEVELS, type SyllabusSection } from '../content/syllabus'
import { levelStats } from '../content/stats'
import { Card, ProgressBar, Stars } from '../components/ui'
import { pick, useLang, useT } from '../i18n'
import { isPassed, stars, useProgress } from '../store/progress'

export function LevelPage() {
  const t = useT()
  const lang = useLang()
  const levelId = parseLevel(useParams().level)
  const level = LEVELS[levelId]
  const { units, sections, currentLevel, setLevel } = useProgress()
  const { done, total } = levelStats(levelId, units)
  const [showDone, setShowDone] = useState(false)

  // Une section est « terminée » quand toutes ses unités sont validées.
  const finished = (s: SyllabusSection) => s.units.every((u) => isPassed(units[unitId(levelId, u.n)]))
  const todo = level.sections.filter((s) => !finished(s))
  const doneSections = level.sections.filter(finished)

  // Prochaine unité rédigée et non validée, dans l'ordre du programme.
  const next = level.sections
    .flatMap((s) => s.units)
    .find((u) => availableId(levelId, u.n) && !isPassed(units[unitId(levelId, u.n)]))

  const renderSection = (section: SyllabusSection) => {
    const ready = sectionUnitIds(levelId, section.id).length
    const test = sections[`${levelId}:${section.id}`]
    const passed = section.units.filter((u) => isPassed(units[unitId(levelId, u.n)])).length
    return (
      <section key={section.id} id={`section-${section.id}`} className="scroll-mt-4">
        <h2 className="mb-2 flex items-baseline justify-between text-lg font-bold text-slate-700">
          {lang === 'en' ? section.titleEn : section.title}
          <span className="text-sm font-medium text-slate-400">
            {passed}/{section.units.length}
          </span>
        </h2>
        <Card className="divide-y divide-slate-100 p-0">
          {section.units.map((u) => {
            const id = availableId(levelId, u.n)
            const title = lang === 'en' ? u.titleEn : u.title
            const content = (
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="w-8 text-right font-mono text-sm text-slate-400">{u.n}</span>
                <span className={`flex-1 ${id ? '' : 'text-slate-400'}`}>{title}</span>
                {id ? (
                  <Stars n={stars(units[id]?.best)} />
                ) : (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">{t('level.soon')}</span>
                )}
              </div>
            )
            return id ? (
              <Link key={u.n} id={`unit-${u.n}`} to={`/unit/${id}`} className={`block scroll-mt-24 hover:bg-slate-50 ${next?.n === u.n ? 'bg-indigo-50/60' : ''}`}>
                {content}
              </Link>
            ) : (
              <div key={u.n}>{content}</div>
            )
          })}
          {ready >= 2 && (
            <Link
              to={`/section/${levelId}/${section.id}`}
              className="flex items-center gap-3 bg-indigo-50/60 px-4 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
            >
              <span className="w-8 text-right">🧩</span>
              <span className="flex-1">{t('level.sectionTest')}</span>
              {test && <Stars n={stars(test.best)} />}
            </Link>
          )}
        </Card>
      </section>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {Object.values(LEVELS).map((l) => (
          <Link
            key={l.id}
            to={`/level/${l.id}`}
            replace
            className={`rounded-full px-4 py-1.5 font-semibold ${l.id === levelId ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'}`}
          >
            {l.id}
          </Link>
        ))}
      </div>
      <header>
        <h1 className="text-3xl font-extrabold">
          {level.name} <span className="text-lg font-medium text-slate-500">{level.cefr}</span>
        </h1>
        <p className="text-slate-600">{pick(lang, { fr: level.description, en: level.descriptionEn })}</p>
        <div className="mt-3 flex items-center gap-3">
          <ProgressBar value={done / total} />
          <span className="text-sm font-semibold whitespace-nowrap text-indigo-600">{t('level.validated', { done, total })}</span>
        </div>
        {currentLevel !== levelId && (
          <button onClick={() => setLevel(levelId)} className="mt-2 text-sm font-semibold text-indigo-600">
            {t('level.makeCurrent')}
          </button>
        )}
      </header>

      <div className="flex flex-wrap gap-2">
        {next && (
          <Link
            to={`/unit/${unitId(levelId, next.n)}`}
            className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-white shadow-sm hover:bg-indigo-700"
          >
            <span className="block text-xs opacity-80">{t('level.continue', { n: next.n })}</span>
            <span className="font-bold">{lang === 'en' ? next.titleEn : next.title}</span>
          </Link>
        )}
        {doneSections.length > 0 && (
          <button
            onClick={() => {
              setShowDone(true)
              setTimeout(() => document.getElementById('done-sections')?.scrollIntoView({ behavior: 'smooth' }), 0)
            }}
            className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200"
          >
            ✓ {t('level.doneSections', { n: doneSections.length })}
          </button>
        )}
      </div>

      {todo.map(renderSection)}

      {doneSections.length > 0 && (
        <div id="done-sections" className="scroll-mt-4 space-y-6">
          <button
            onClick={() => setShowDone((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 font-semibold text-emerald-800 ring-1 ring-emerald-200"
          >
            <span>✓ {t('level.doneSections', { n: doneSections.length })}</span>
            <span>{showDone ? '▲' : '▼'}</span>
          </button>
          {showDone && doneSections.map(renderSection)}
        </div>
      )}
    </div>
  )
}
