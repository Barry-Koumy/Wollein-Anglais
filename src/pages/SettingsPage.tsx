import { useState } from 'react'
import { Button, Card } from '../components/ui'
import { useT } from '../i18n'
import { useProgress, type UiLang } from '../store/progress'

const LANGS: { id: UiLang; label: string }[] = [
  { id: 'fr', label: '🇫🇷 Français' },
  { id: 'en', label: '🇬🇧 English' },
]

export function SettingsPage() {
  const t = useT()
  const { uiLang, setUiLang, reset } = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const [done, setDone] = useState(false)

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">{t('settings.title')}</h1>

      <Card className="space-y-3">
        <h2 className="text-lg font-bold">{t('settings.lang')}</h2>
        <p className="text-sm text-slate-600">{t('settings.langDesc')}</p>
        <div className="grid grid-cols-2 gap-2">
          {LANGS.map((l) => (
            <button
              key={l.id}
              onClick={() => setUiLang(l.id)}
              className={`rounded-xl border-2 px-4 py-3 font-semibold ${uiLang === l.id ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200'}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-lg font-bold">{t('settings.reset')}</h2>
        <p className="text-sm text-slate-600">{t('settings.resetDesc')}</p>
        {confirmReset ? (
          <div className="flex gap-2">
            <Button
              variant="danger"
              onClick={() => {
                reset()
                setConfirmReset(false)
                setDone(true)
              }}
            >
              {t('settings.resetConfirm')}
            </Button>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              {t('settings.cancel')}
            </Button>
          </div>
        ) : (
          <Button variant="ghost" className="text-rose-700 ring-1 ring-rose-200" onClick={() => setConfirmReset(true)}>
            {t('settings.resetBtn')}
          </Button>
        )}
        {done && <p className="text-emerald-700">{t('settings.done')}</p>}
      </Card>

      <p className="text-center text-xs text-slate-400">{t('settings.footer')}</p>
    </div>
  )
}
