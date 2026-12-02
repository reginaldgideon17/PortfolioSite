import { useEffect, useState } from 'react'
import AdminPage from './components/AdminPage.jsx'
import { defaultContent, mergeContent } from './data/portfolioContent.js'
import AboutPage from './pages/AboutPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import WorkPage from './pages/WorkPage.jsx'
import { fetchPortfolioContent, isSupabaseConfigured, savePortfolioContent } from './lib/supabase.js'

const pages = {
  '/': { component: HomePage, title: 'Software Developer' },
  '/about': { component: AboutPage, title: 'About' },
  '/work': { component: WorkPage, title: 'Work' },
  '/blog': { component: BlogPage, title: 'Blog' },
  '/contact': { component: ContactPage, title: 'Contact' },
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const isAdminPage = path === '/admin'
  const currentPage = pages[path] ?? pages['/']
  const CurrentPage = currentPage.component
  const [content, setContent] = useState(defaultContent)
  const [loadError, setLoadError] = useState('')
  const [saveState, setSaveState] = useState('')
  const [contentLoaded, setContentLoaded] = useState(!isSupabaseConfigured)

  useEffect(() => {
    document.title = isAdminPage
      ? 'Admin — CodeWithGhost'
      : path === '/'
        ? `${content.siteName} — Software Developer`
        : `${currentPage.title} — ${content.siteName}`
  }, [content.siteName, currentPage.title, isAdminPage, path])

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return
    }

    fetchPortfolioContent()
      .then((savedContent) => {
        setContent(mergeContent(savedContent))
        setContentLoaded(true)
      })
      .catch((error) => {
        setLoadError(`Could not load published portfolio content: ${error.message}`)
        setContentLoaded(true)
      })
  }, [])

  async function saveContent(nextContent) {
    await savePortfolioContent(nextContent)
    setContent(mergeContent(nextContent))
    setSaveState('saved')
    window.setTimeout(() => setSaveState(''), 3500)
  }

  if (isAdminPage) {
    if (!contentLoaded) {
      return <main className="admin-login"><p>Loading published content…</p></main>
    }

    if (loadError) {
      return <main className="admin-login"><div className="admin-login-card"><span className="admin-eyebrow">CONTENT UNAVAILABLE</span><h1>Could not load the website content.</h1><p className="admin-message is-error" role="alert">{loadError}</p><a className="admin-back-link" href="/">← Back to portfolio</a></div></main>
    }

    return <AdminPage content={content} onSave={saveContent} saveState={saveState} />
  }

  return (
    <>
      {loadError && <p className="content-load-error" role="alert">{loadError}</p>}
      <CurrentPage content={content} />
    </>
  )
}
