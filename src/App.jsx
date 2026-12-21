import { useCallback, useEffect, useState } from 'react'
import IntroLoader from './components/IntroLoader'
import Navbar from './components/Navbar'
import OrbitBuddy from './components/OrbitBuddy'
import Hero from './sections/Hero'
import About from './sections/About'
import Work from './sections/Work'
import Experience from './sections/Experience'
import Expertise from './sections/Expertise'
import Education from './sections/Education'
import BrandCoverage from './sections/BrandCoverage'
import PaidAdvertising from './sections/PaidAdvertising'
import Production from './sections/Production'
import ClientServicing from './sections/ClientServicing'
import Contact from './sections/Footer'
import ProjectPage from './sections/ProjectPage'
import { projectData } from './data/projects'

function getRouteProject() {
  const projectSlug = window.location.hash.match(/^#work\/(.+)$/)?.[1]
  return projectData.find((project) => project.slug === projectSlug) ?? null
}

function App() {
  const [isIntroVisible, setIsIntroVisible] = useState(true)
  const [routeProject, setRouteProject] = useState(getRouteProject)
  const [theme, setTheme] = useState(() => {
    const rootTheme = document.documentElement.dataset.theme
    return rootTheme === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const themeColor = getComputedStyle(document.documentElement)
      .getPropertyValue('--color-background')
      .trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor)

    try {
      localStorage.setItem('nikit-theme', theme)
    } catch {
      // Theme remains active for the current session if storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    const handleLocationChange = () => setRouteProject(getRouteProject())

    window.addEventListener('hashchange', handleLocationChange)
    window.addEventListener('popstate', handleLocationChange)
    return () => {
      window.removeEventListener('hashchange', handleLocationChange)
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])

  useEffect(() => {
    if (routeProject) {
      window.scrollTo(0, 0)
      document.title = `${routeProject.name} — Nikit Mathur`
      return
    }

    document.title = 'Nikit Mathur — Digital Marketing Lead'
    if (window.location.hash === '#work') {
      window.requestAnimationFrame(() => {
        document.getElementById('work')?.scrollIntoView()
      })
    }
  }, [routeProject])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  const handleIntroFinished = useCallback(() => {
    setIsIntroVisible(false)
  }, [])

  return (
    <>
      <IntroLoader onFinished={handleIntroFinished} />
      <OrbitBuddy isIntroFinished={!isIntroVisible} />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        isIntroFinished={!isIntroVisible}
        isProjectPage={Boolean(routeProject)}
      />
      {routeProject ? (
        <main>
          <ProjectPage project={routeProject} />
        </main>
      ) : (
        <>
          <main>
            <Hero isIntroFinished={!isIntroVisible} />
            <About />
            <Expertise />
            <Experience />
            <BrandCoverage />
            <PaidAdvertising />
            <Production />
            <Work />
            <Education />
            <ClientServicing />
          </main>
          <Contact />
        </>
      )}
    </>
  )
}

export default App
