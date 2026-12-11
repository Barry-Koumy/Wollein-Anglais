import { useState } from 'react'
import { Link } from 'react-router-dom'
import { availableId } from '../content'
import { unitId } from '../content/schema'
import { LEVELS } from '../content/syllabus'
import { levelStats } from '../content/stats'
import { READING_IDS } from '../content/reading/ids'
import { Card, ProgressBar } from '../components/ui'
import { pick, useLang, useT } from '../i18n'
import { dueKeys, isPassed, useProgress } from '../store/progress'

export function Home() {
  const t = useT()
  const lang = useLang()
  const { xp, streak, review, units, currentLevel, placement, readings } = useProgress()
  const due = dueKeys(review).length
  const level = LEVELS[currentLevel]
  const { done, total } = levelStats(currentLevel, units)
  const next = level.sections
    .flatMap((s) => s.units)
    .find((u) => availableId(currentLevel, u.n) && !isPassed(units[unitId(currentLevel, u.n)]))
  const texts = READING_IDS[currentLevel]
  const textsRead = texts.filter((id) => readings[id]).length
  const [todayStr] = useState(() => new Date().toISOString().slice(0, 10))
  const streakAlive = streak.lastDay === todayStr

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-3xl font-extrabold">{t('home.hello')}</h1>
        <p className="text-slate-600">{t('home.tagline')}</p>
      </header>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center">
          <p className="text-2xl font-bold">{xp}</p>
          <p className="text-xs text-slate-500">XP</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold">
            {streak.count} {streakAlive ? '🔥' : ''}
          </p>
          <p className="text-xs text-slate-500">{t('home.streak')}</p>
        </Card>
        <Link to="/review">
          <Card className="h-full text-center hover:border-indigo-300">
            <p className="text-2xl font-bold">{due}</p>
            <p className="text-xs text-slate-500">{t('home.toReview')}</p>
          </Card>
        </Link>
      </div>

      <Card>
        <div className="flex items-baseline justify-between">
          <p className="text-sm text-slate-500">
            {level.name} · {level.cefr}
          </p>
          <p className="text-2xl font-extrabold text-indigo-600">
            {done}
            <span className="text-base font-semibold text-slate-400"> / {total}</span>
          </p>
        </div>
        <p className="mb-2 text-sm text-slate-600">{t('home.validated')}</p>
        <ProgressBar value={done / total} />
        {next ? (
          <Link to={`/unit/${unitId(currentLevel, next.n)}`} className="mt-4 block rounded-xl bg-indigo-600 p-4 text-white hover:bg-indigo-700">
            <p className="text-sm opacity-80">{t('home.continue', { n: next.n })}</p>
            <p className="text-lg font-bold">{lang === 'en' ? next.titleEn : next.title}</p>
          </Link>
        ) : (
          <Link to={`/level/${currentLevel}`} className="mt-4 block font-semibold text-indigo-600">
            {t('home.seeAll')}
          </Link>
        )}
      </Card>

      {texts.length > 0 && (
        <Link to={`/reading?level=${currentLevel}`}>
          <Card className="hover:border-indigo-300">
            <p className="font-semibold">{t('home.reading', { level: currentLevel })}</p>
            <p className="text-sm text-slate-600">{t('home.readingSub', { done: textsRead, total: texts.length })}</p>
          </Card>
        </Link>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {Object.values(LEVELS).map((l) => {
          const s = levelStats(l.id, units)
          return (
            <Link key={l.id} to={`/level/${l.id}`}>
              <Card className={`h-full hover:border-indigo-300 ${l.id === currentLevel ? 'border-indigo-400' : ''}`}>
                <div className="flex items-baseline justify-between">
                  <p className="text-xl font-bold">{l.name}</p>
                  <p className="text-sm font-semibold text-indigo-600">
                    {s.done}/{s.total}
                  </p>
                </div>
                <p className="text-sm text-slate-500">{l.cefr}</p>
                <p className="mt-1 text-sm">{pick(lang, { fr: l.description, en: l.descriptionEn })}</p>
              </Card>
            </Link>
          )
        })}
      </div>

      <Link to="/placement">
        <Card className="hover:border-indigo-300">
          <p className="font-semibold">{t('home.placement')}</p>
          <p className="text-sm text-slate-600">
            {placement
              ? t('home.placementDone', { level: placement.level, score: Math.round(placement.score * 100) })
              : t('home.placementTodo')}
          </p>
        </Card>
      </Link>
    </div>
  )
}
