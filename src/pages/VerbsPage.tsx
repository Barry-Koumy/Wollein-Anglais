import { useMemo, useState } from 'react'
import { frequencyRank, IRREGULAR_VERBS, verbPattern, type Verb, type VerbPattern } from '../content/appendix/irregular-verbs'
import { matches } from '../engine/checkAnswer'
import { shuffle } from '../engine/questions'
import { ChoiceInput } from '../components/exercises/ChoiceInput'
import { Button, Card, inputClass, ProgressBar } from '../components/ui'
import { useT } from '../i18n'
import { useProgress, VERB_STREAK_TO_MASTER, verbPriority } from '../store/progress'

type Mode = 'past' | 'pp' | 'both' | 'meaning'
type Pool = 'smart' | 'todo' | 'all'
interface QuizConfig {
  mode: Mode
  pool: Pool
  size: number
}

const accept = (form: string) => form.split('/')

function MasteredToggle({ base }: { base: string }) {
  const t = useT()
  const mastered = useProgress((s) => s.masteredVerbs.includes(base))
  const toggle = useProgress((s) => s.toggleVerb)
  return (
    <Button variant={mastered ? 'soft' : 'ghost'} className="ring-1 ring-slate-200" onClick={() => toggle(base)} type="button">
      {mastered ? t('verbs.isMastered') : t('verbs.markMastered')}
    </Button>
  )
}

/** Question « signification » : 4 sens proposés. */
function meaningItem(v: Verb) {
  const others = shuffle(IRREGULAR_VERBS.filter((x) => x[0] !== v[0])).slice(0, 3).map((x) => x[3])
  const options = shuffle([v[3], ...others])
  return { prompt: v[0], options, answer: options.indexOf(v[3]) }
}

function Quiz({ config, onExit }: { config: QuizConfig; onExit: () => void }) {
  const t = useT()
  const recordVerb = useProgress((s) => s.recordVerb)
  const [deck] = useState(() => {
    const { masteredVerbs, verbStats } = useProgress.getState()
    if (config.pool === 'smart') {
      // Révision intelligente : verbes ratés et à revoir d'abord, puis les nouveaux (les plus courants en premier).
      const now = Date.now()
      const ranked = IRREGULAR_VERBS.filter((v) => !masteredVerbs.includes(v[0]) || (verbStats[v[0]]?.due ?? Infinity) <= now)
        .map((v) => ({ v, p: verbPriority(verbStats[v[0]], now), f: frequencyRank(v) }))
        .sort((a, b) => a.p - b.p || a.f - b.f)
      return shuffle(ranked.slice(0, config.size).map((x) => x.v))
    }
    const pool = config.pool === 'todo' ? IRREGULAR_VERBS.filter((v) => !masteredVerbs.includes(v[0])) : IRREGULAR_VERBS
    return shuffle(pool).slice(0, config.size)
  })
  const [i, setI] = useState(0)
  const [past, setPast] = useState('')
  const [pp, setPp] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState<Verb[]>([])
  const v: Verb | undefined = deck[i]
  const choice = useMemo(() => (v && config.mode === 'meaning' ? meaningItem(v) : null), [v, config.mode])

  if (deck.length === 0) {
    return (
      <Card className="text-center">
        <p>{t('verbs.poolEmpty')}</p>
        <Button className="mt-4" onClick={onExit}>
          {t('verbs.back')}
        </Button>
      </Card>
    )
  }

  if (!v) {
    return (
      <div className="space-y-4">
        <Card className="text-center">
          <p className="text-3xl font-bold">
            {score} / {deck.length}
          </p>
          <Button className="mt-4" onClick={onExit}>
            {t('verbs.back')}
          </Button>
        </Card>
        {missed.length > 0 && (
          <Card>
            <h3 className="mb-2 font-bold">{t('q.mistakesTitle')}</h3>
            <ul className="space-y-1 text-sm">
              {missed.map((m) => (
                <li key={m[0]}>
                  <strong>{m[0]}</strong> · {m[1]} · {m[2]} <span className="text-slate-500">— {m[3]}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    )
  }

  const answer = (ok: boolean) => {
    setResult(ok)
    recordVerb(v[0], ok)
    if (ok) setScore((s) => s + 1)
    else setMissed((m) => [...m, v])
  }
  const next = () => {
    setI(i + 1)
    setPast('')
    setPp('')
    setResult(null)
  }
  const askPast = config.mode === 'past' || config.mode === 'both'
  const askPp = config.mode === 'pp' || config.mode === 'both'

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <ProgressBar value={i / deck.length} />
        <span className="text-sm text-slate-500">
          {i + 1}/{deck.length}
        </span>
      </div>
      <Card>
        {config.mode === 'meaning' && choice && (
          <>
            <p className="text-sm text-slate-500">{t('verbs.whatMeaning')}</p>
            <p className="mb-2 text-3xl font-bold">{v[0]}</p>
            <ChoiceInput key={i} keepOrder item={choice} disabled={result !== null} onSubmit={(ok) => answer(ok)} hidePrompt />
          </>
        )}

        {config.mode !== 'meaning' && (
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault()
              if (result !== null) return next()
              const ok = (!askPast || matches(past, accept(v[1]))) && (!askPp || matches(pp, accept(v[2])))
              answer(ok)
            }}
          >
            <p className="text-sm text-slate-500">{v[3]}</p>
            <p className="text-3xl font-bold">{v[0]}</p>
            {askPast && (
              <input
                autoFocus
                autoCapitalize="off"
                autoComplete="off"
                className={inputClass}
                placeholder={t('verbs.past')}
                value={past}
                onChange={(e) => setPast(e.target.value)}
                disabled={result !== null}
              />
            )}
            {askPp && (
              <input
                autoFocus={!askPast}
                autoCapitalize="off"
                autoComplete="off"
                className={inputClass}
                placeholder={t('verbs.pp')}
                value={pp}
                onChange={(e) => setPp(e.target.value)}
                disabled={result !== null}
              />
            )}
            {result === null && (
              <Button disabled={(askPast && !past.trim()) || (askPp && !pp.trim())}>{t('q.check')}</Button>
            )}
          </form>
        )}

        {result !== null && (
          <div className={`mt-4 rounded-xl p-3 ${result ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
            <p className="font-semibold">
              {result ? t('verbs.correct') : '✗'} — {v[0]} · {v[1]} · {v[2]} ({v[3]})
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button autoFocus onClick={next}>
                {t('verbs.next')}
              </Button>
              <MasteredToggle base={v[0]} />
            </div>
            <VerbStreak base={v[0]} />
          </div>
        )}
      </Card>
    </div>
  )
}

/** Progression vers « maîtrisé » : bonnes réponses d'affilée. */
function VerbStreak({ base }: { base: string }) {
  const t = useT()
  const stat = useProgress((s) => s.verbStats[base])
  const mastered = useProgress((s) => s.masteredVerbs.includes(base))
  if (mastered) return null
  const n = Math.min(stat?.streak ?? 0, VERB_STREAK_TO_MASTER)
  return (
    <p className="mt-2 text-xs opacity-80">
      {t('verbs.streak', { n, total: VERB_STREAK_TO_MASTER })}
    </p>
  )
}

function Option<T>({ value, current, set, label }: { value: T; current: T; set: (v: T) => void; label: string }) {
  return (
    <button
      type="button"
      onClick={() => set(value)}
      className={`rounded-xl border-2 px-3 py-2 text-left ${current === value ? 'border-indigo-500 bg-indigo-50 font-semibold' : 'border-slate-200'}`}
    >
      {label}
    </button>
  )
}

function QuizSetup({ onStart }: { onStart: (c: QuizConfig) => void }) {
  const t = useT()
  const mastered = useProgress((s) => s.masteredVerbs)
  const todo = IRREGULAR_VERBS.length - mastered.length
  const [mode, setMode] = useState<Mode>('both')
  const [pool, setPool] = useState<Pool>(todo > 0 ? 'smart' : 'all')
  const [size, setSize] = useState(10)

  return (
    <Card className="space-y-4">
      <div>
        <p className="mb-2 font-bold">{t('verbs.quizTitle')}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {(['past', 'pp', 'both', 'meaning'] as const).map((m) => (
            <Option key={m} value={m} current={mode} set={setMode} label={t(`verbs.mode.${m}`)} />
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 font-bold">{t('verbs.quizPool')}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Option value="smart" current={pool} set={setPool} label={t('verbs.pool.smart')} />
          <Option value="todo" current={pool} set={setPool} label={t('verbs.pool.todo', { n: todo })} />
          <Option value="all" current={pool} set={setPool} label={t('verbs.pool.all', { n: IRREGULAR_VERBS.length })} />
        </div>
      </div>
      <div>
        <p className="mb-2 font-bold">{t('verbs.size')}</p>
        <div className="flex gap-2">
          {[10, 20, 50].map((n) => (
            <Option key={n} value={n} current={size} set={setSize} label={String(n)} />
          ))}
        </div>
      </div>
      <Button className="w-full" onClick={() => onStart({ mode, pool, size })}>
        {t('verbs.startQuiz')}
      </Button>
    </Card>
  )
}

type Sort = 'freq' | 'alpha' | 'pattern'
const PATTERNS: VerbPattern[] = ['AAA', 'ABB', 'ABA', 'ABC']

function VerbTable({ list }: { list: Verb[] }) {
  const t = useT()
  const mastered = useProgress((s) => s.masteredVerbs)
  const stats = useProgress((s) => s.verbStats)
  const toggle = useProgress((s) => s.toggleVerb)
  return (
    <Card className="overflow-x-auto p-0">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-2 py-2 text-center" title={t('verbs.mastered')}>
              ✓
            </th>
            <th className="px-2 py-2">
              {t('verbs.base')} <span className="font-normal text-slate-400">· {t('verbs.meaning')}</span>
            </th>
            <th className="px-2 py-2">{t('verbs.past')}</th>
            <th className="px-2 py-2">{t('verbs.pp')}</th>
          </tr>
        </thead>
        <tbody>
          {list.map((v) => {
            const done = mastered.includes(v[0])
            const st = stats[v[0]]
            return (
              <tr key={v[0]} className={`border-t border-slate-100 ${done ? 'bg-emerald-50/50' : ''}`}>
                <td className="px-2 py-1 text-center">
                  <input
                    type="checkbox"
                    aria-label={`${t('verbs.mastered')} : ${v[0]}`}
                    className="h-5 w-5 accent-emerald-600"
                    checked={done}
                    onChange={() => toggle(v[0])}
                  />
                </td>
                <td className="px-2 py-1.5">
                  <span className="font-semibold">{v[0]}</span>
                  {!done && st && st.wrong > 0 && (
                    <span className="ml-1 rounded bg-rose-100 px-1 text-[10px] font-semibold text-rose-700" title={t('verbs.missed')}>
                      ✗{st.wrong}
                    </span>
                  )}
                  <span className="block text-xs text-slate-500">{v[3]}</span>
                </td>
                <td className="px-2 py-1.5">{v[1].replace('/', ' / ')}</td>
                <td className="px-2 py-1.5">{v[2].replace('/', ' / ')}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </Card>
  )
}

export function VerbsPage() {
  const t = useT()
  const [view, setView] = useState<'list' | 'setup' | QuizConfig>('list')
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState<Sort>('freq')
  const [showDone, setShowDone] = useState(false)
  const mastered = useProgress((s) => s.masteredVerbs)
  const setMany = useProgress((s) => s.setVerbsMastered)

  const f = filter.trim().toLowerCase()
  const sorted = useMemo(() => {
    const list = IRREGULAR_VERBS.filter((v) => !f || v.some((x) => x.toLowerCase().includes(f)))
    if (sort === 'alpha') return list
    return [...list].sort((a, b) => frequencyRank(a) - frequencyRank(b))
  }, [f, sort])
  const todo = sorted.filter((v) => !mastered.includes(v[0]))
  const done = sorted.filter((v) => mastered.includes(v[0]))

  const tables = (list: Verb[]) =>
    sort === 'pattern' ? (
      PATTERNS.map((p) => {
        const group = list.filter((v) => verbPattern(v) === p)
        return group.length === 0 ? null : (
          <div key={p} className="space-y-2">
            <h3 className="font-bold text-slate-700">
              {t(`verbs.pattern.${p}`)} <span className="text-sm font-normal text-slate-400">({group.length})</span>
            </h3>
            <VerbTable list={group} />
          </div>
        )
      })
    ) : (
      <VerbTable list={list} />
    )

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">{t('verbs.title')}</h1>
          <p className="text-slate-600">{t('verbs.count', { total: IRREGULAR_VERBS.length, mastered: mastered.length })}</p>
        </div>
        {view === 'list' ? (
          <Button onClick={() => setView('setup')}>{t('verbs.quiz')}</Button>
        ) : (
          <Button variant="ghost" onClick={() => setView('list')}>
            {t('verbs.back')}
          </Button>
        )}
      </header>

      {view === 'setup' && <QuizSetup onStart={(c) => setView(c)} />}
      {typeof view === 'object' && <Quiz config={view} onExit={() => setView('list')} />}

      {view === 'list' && (
        <>
          <ProgressBar value={mastered.length / IRREGULAR_VERBS.length} />
          <p className="text-sm text-slate-500">{t('verbs.autoMaster', { n: VERB_STREAK_TO_MASTER })}</p>
          <input className={inputClass} placeholder={t('verbs.search')} value={filter} onChange={(e) => setFilter(e.target.value)} />
          <div className="flex flex-wrap items-center gap-2">
            {(['freq', 'alpha', 'pattern'] as const).map((k) => (
              <button
                key={k}
                onClick={() => setSort(k)}
                className={`rounded-full px-3 py-1 text-sm font-semibold ${sort === k ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'}`}
              >
                {t(`verbs.sort.${k}`)}
              </button>
            ))}
            <span className="flex-1" />
            {done.length > 0 && (
              <button
                className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200"
                onClick={() => {
                  setShowDone(true)
                  setTimeout(() => document.getElementById('verbs-done')?.scrollIntoView({ behavior: 'smooth' }), 0)
                }}
              >
                ✓ {t('verbs.goDone', { n: done.length })}
              </button>
            )}
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">{t('verbs.toLearn', { n: todo.length })}</h2>
            {todo.length > 0 && (
              <button className="text-sm font-semibold text-indigo-600" onClick={() => setMany(todo.map((v) => v[0]), true)}>
                {t('verbs.markAll')}
              </button>
            )}
          </div>
          {todo.length > 0 ? tables(todo) : <Card className="text-center text-emerald-700">{t('verbs.allMastered')}</Card>}

          {done.length > 0 && (
            <div id="verbs-done" className="scroll-mt-4 space-y-3">
              <button
                onClick={() => setShowDone((v) => !v)}
                className="flex w-full items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 font-semibold text-emerald-800 ring-1 ring-emerald-200"
              >
                <span>✓ {t('verbs.goDone', { n: done.length })}</span>
                <span>{showDone ? '▲' : '▼'}</span>
              </button>
              {showDone && (
                <>
                  <div className="text-right">
                    <button className="text-sm font-semibold text-indigo-600" onClick={() => setMany(done.map((v) => v[0]), false)}>
                      {t('verbs.unmarkAll')}
                    </button>
                  </div>
                  {tables(done)}
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
