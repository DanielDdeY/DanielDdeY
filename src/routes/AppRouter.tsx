import { lazy, Suspense, useLayoutEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import HomePage from '../pages/HomePage'
import { usePreferences } from '../hooks/preferences'
import { projects } from '../projects'
import { profile } from '../data/profile'
const ProjectPage = lazy(() => import('../pages/ProjectPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))
export function AppRouter() {
  const { t, lang } = usePreferences()
  const location = useLocation()
  useLayoutEffect(() => {
    const project = projects.find((p) => location.pathname === '/projects/' + p.id)
    document.title = project
      ? project.title + ' · ' + profile.name
      : profile.name + ' · ' + profile.role[lang]
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', project?.description[lang] ?? profile.summary[lang])
  }, [lang, location.pathname])
  useLayoutEffect(() => {
    // Leave the skip link first in the tab order on initial page load.
    if (location.key === 'default' && !location.hash) return
    const target =
      document.getElementById(location.hash.slice(1)) ?? document.getElementById('main')
    target?.focus({ preventScroll: true })
    target?.scrollIntoView?.({ behavior: location.hash ? 'auto' : 'instant' })
  }, [location])
  return (
    <>
      <a
        href="#/"
        className="skip"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        {t('skip')}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="detail" role="status">
              …
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:id" element={<ProjectPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
    </>
  )
}
