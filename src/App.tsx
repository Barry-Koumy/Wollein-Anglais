import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import { LevelPage } from './pages/LevelPage'
import { UnitPage } from './pages/UnitPage'
import { ReviewPage } from './pages/ReviewPage'
import { SettingsPage } from './pages/SettingsPage'
import { BackButtonHandler } from './platform/BackButton'
import { Loading } from './components/ui'

// Pages moins fréquentes : chargées à la demande pour alléger le démarrage.
const SectionTestPage = lazy(() => import('./pages/SectionTestPage').then((m) => ({ default: m.SectionTestPage })))
const PlacementPage = lazy(() => import('./pages/PlacementPage').then((m) => ({ default: m.PlacementPage })))
const VerbsPage = lazy(() => import('./pages/VerbsPage').then((m) => ({ default: m.VerbsPage })))
const ReadingListPage = lazy(() => import('./pages/ReadingPage').then((m) => ({ default: m.ReadingListPage })))
const ReadingPage = lazy(() => import('./pages/ReadingPage').then((m) => ({ default: m.ReadingPage })))
import { useT } from './i18n'
import { useProgress } from './store/progress'

/** Remonte en haut de page à chaque changement d'écran. */
function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.getElementById('main')?.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Nav() {
  const t = useT()
  const level = useProgress((s) => s.currentLevel)
  const items = [
    { to: '/', label: t('nav.home'), icon: '🏠', end: true },
    { to: `/level/${level}`, label: t('nav.course'), icon: '📘', match: '/level' },
    { to: '/reading', label: t('nav.reading'), icon: '📖' },
    { to: '/review', label: t('nav.review'), icon: '🔁' },
    { to: '/verbs', label: t('nav.verbs'), icon: '📋' },
    { to: '/settings', label: t('nav.settings'), icon: '⚙️' },
  ]
  const { pathname } = useLocation()
  return (
    // Mobile : barre fixe en bas de l'écran. Ordinateur : colonne à gauche.
    <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:static md:w-56 md:shrink-0 md:flex-col md:border-t-0 md:border-r md:p-3">
      <p className="mb-4 hidden px-3 pt-2 text-xl font-extrabold text-indigo-600 md:block">Wollein</p>
      {items.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.end}
          className={({ isActive }) => {
            const active = isActive || (n.match && pathname.startsWith(n.match)) || (n.match && pathname.startsWith('/unit'))
            return `flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[11px] md:flex-none md:flex-row md:gap-3 md:rounded-xl md:px-3 md:py-2.5 md:text-base ${
              active ? 'font-semibold text-indigo-600 md:bg-indigo-50' : 'text-slate-500 md:hover:bg-slate-100'
            }`
          }}
        >
          <span className="text-xl md:text-lg">{n.icon}</span>
          <span className="truncate">{n.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

// HashRouter : fonctionne sans serveur (Tauri, Capacitor)
export default function App() {
  const lang = useProgress((s) => s.uiLang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <HashRouter>
      <ScrollTop />
      <BackButtonHandler />
      <div className="flex h-full flex-col md:flex-row">
        <Nav />
        <main id="main" className="flex-1 overflow-y-auto pt-[env(safe-area-inset-top)]">
          {/* pb-24 : place pour la barre fixe en bas sur mobile */}
          <div className="mx-auto max-w-3xl p-4 pb-28 md:p-8">
            <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/level/:level" element={<LevelPage />} />
              <Route path="/unit/:id" element={<UnitPage />} />
              <Route path="/section/:level/:sectionId" element={<SectionTestPage />} />
              <Route path="/reading" element={<ReadingListPage />} />
              <Route path="/reading/:id" element={<ReadingPage />} />
              <Route path="/review" element={<ReviewPage />} />
              <Route path="/placement" element={<PlacementPage />} />
              <Route path="/verbs" element={<VerbsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Home />} />
            </Routes>
            </Suspense>
          </div>
        </main>
      </div>
    </HashRouter>
  )
}
