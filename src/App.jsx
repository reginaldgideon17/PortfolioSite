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
  '/': {
    component: HomePage,
    title: 'Reginald Gideon Sowah',
    description: (siteName) => `Official portfolio of Reginald Gideon Sowah (${siteName}), showcasing software projects, web development skills, and digital experiences.`,
  },
  '/about': {
    component: AboutPage,
    title: 'About Reginald Gideon Sowah',
    description: (siteName) => `Learn about Reginald Gideon Sowah, a software developer behind ${siteName}, who builds thoughtful websites and modern digital experiences.`,
  },
  '/work': {
    component: WorkPage,
    title: 'Projects by Reginald Gideon Sowah',
    description: (siteName) => `Explore web development projects and services by Reginald Gideon Sowah (${siteName}).`,
  },
  '/blog': {
    component: BlogPage,
    title: 'Blog by Reginald Gideon Sowah',
    description: (siteName) => `Read writing and ideas from Reginald Gideon Sowah (${siteName}) about web development and building for the web.`,
  },
  '/contact': {
    component: ContactPage,
    title: 'Contact Reginald Gideon Sowah',
    description: (siteName) => `Contact Reginald Gideon Sowah (${siteName}) about web development projects, collaborations, and opportunities.`,
  },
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
    if (isAdminPage) {
      document.title = 'Admin — CodeWithGhost'
      return
    }

    if (!contentLoaded) {
      return
    }

    document.title = path === '/'
      ? `${content.siteName} | ${currentPage.title} — Software Developer`
      : `${currentPage.title} | ${content.siteName}`
    document.querySelector('meta[name="description"]')
      ?.setAttribute('content', currentPage.description(content.siteName))
  }, [content.siteName, contentLoaded, currentPage, isAdminPage, path])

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

  if (!contentLoaded) {
    return <main className="portfolio-loading" aria-live="polite">Loading portfolio…</main>
  }

  if (loadError) {
    return <main className="portfolio-loading" role="alert">{loadError}</main>
  }

  return (
    <>
      <CurrentPage content={content} />
    </>
  )
}
