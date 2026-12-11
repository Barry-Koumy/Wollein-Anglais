import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import { App } from '@capacitor/app'
import { useT } from '../i18n'

/**
 * Bouton retour d'Android :
 * - revient à l'écran précédent s'il y en a un ;
 * - sinon remonte à l'accueil ;
 * - à l'accueil, il faut appuyer deux fois (en moins de 2 s) pour quitter.
 */
export function BackButtonHandler() {
  const navigate = useNavigate()
  const location = useLocation()
  const t = useT()
  const path = useRef(location.pathname)
  const lastPress = useRef(0)
  const [toast, setToast] = useState(false)

  useEffect(() => {
    path.current = location.pathname
  }, [location.pathname])

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return
    const listener = App.addListener('backButton', () => {
      const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
      if (path.current !== '/') {
        if (idx > 0) navigate(-1)
        else navigate('/', { replace: true })
        return
      }
      const now = Date.now()
      if (now - lastPress.current < 2000) {
        App.exitApp()
      } else {
        lastPress.current = now
        setToast(true)
        setTimeout(() => setToast(false), 2000)
      }
    })
    return () => {
      listener.then((l) => l.remove())
    }
  }, [navigate])

  if (!toast) return null
  return (
    <div className="fixed inset-x-0 bottom-24 z-50 flex justify-center">
      <p className="rounded-full bg-slate-800 px-4 py-2 text-sm text-white shadow-lg">{t('app.exitHint')}</p>
    </div>
  )
}
