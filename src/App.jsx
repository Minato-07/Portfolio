import React, { useEffect, useRef, useState } from 'react'
import IntroReveal from './components/intro/IntroReveal'
import Layout from './components/layout/Layout'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Apps from './components/sections/Apps'
import Skills from './components/sections/Skills'
import Education from './components/sections/Education'
import Contact from './components/sections/Contact'
import WorkPage from './components/WorkPage'
import GlintPage from './components/GlintPage'
import GlintPrivacyPage from './components/GlintPrivacyPage'
import NotFound from './components/NotFound'

const TITLES = {
  '/': 'Musfiq Hasan — Full Stack, App & AI/ML Developer',
  '/work': 'Work — Musfiq Hasan',
  '/glint': 'Glint — Notes, links and files between your PC and phone',
  '/glint/privacy': 'Privacy policy — Glint',
}

const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/'

export default function App() {
  const [path, setPath] = useState(currentPath)
  const pendingSection = useRef(null)

  // Go to a page and, optionally, to an element id on that page.
  const navigate = (target, sectionId = null) => {
    if (target === path) {
      if (sectionId) document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    pendingSection.current = sectionId
    window.history.pushState({}, '', target)
    setPath(target)
  }

  useEffect(() => {
    const onPop = () => setPath(currentPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.title = TITLES[path] || 'Page not found — Musfiq Hasan'
    const target = pendingSection.current || window.location.hash.slice(1)
    const section = target && document.getElementById(target)
    pendingSection.current = null
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])

  return (
    <Layout navigate={navigate}>
      {path === '/' && <HomePage navigate={navigate} />}
      {path === '/work' && <WorkPage />}
      {path === '/glint' && <GlintPage navigate={navigate} />}
      {path === '/glint/privacy' && <GlintPrivacyPage navigate={navigate} />}
      {!TITLES[path] && <NotFound navigate={navigate} />}
    </Layout>
  )
}

function HomePage({ navigate }) {
  return (
    <>
      <IntroReveal />
      <main>
        <Hero navigate={navigate} />
        <About />
        <Projects navigate={navigate} />
        <Apps navigate={navigate} />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  )
}
