import { useEffect, useRef, useState } from 'react'
import type { PageId } from './types'
import TopNav from './components/TopNav'
import Landing from './pages/Landing'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import './portfolio.css'
import { listen, post } from './sync'

export default function Showcase() {
  const [page, setPage] = useState<PageId>('home')
  const [focusProject, setFocusProject] = useState<string | null>(null)
  const [focusJob, setFocusJob] = useState<string | null>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  // keep the tab in step with the other copy of the desktop (see sync.ts)
  const pageRef = useRef(page)
  useEffect(() => {
    pageRef.current = page
  }, [page])
  useEffect(() => {
    const stop = listen((msg) => {
      if (msg.type === 'page-hello') post({ type: 'page', page: pageRef.current })
      if (msg.type === 'page' && msg.page !== pageRef.current) {
        setPage(msg.page)
        bodyRef.current?.scrollTo(0, 0)
      }
    })
    post({ type: 'page-hello' })
    return stop
  }, [])

  const show = (next: PageId) => {
    setPage(next)
    post({ type: 'page', page: next })
  }

  const navigate = (next: PageId) => {
    show(next)
    setFocusProject(null)
    setFocusJob(null)
    bodyRef.current?.scrollTo(0, 0)
  }

  // jump from a project name in the About story to its card on the Projects page
  const openProject = (name: string) => {
    show('projects')
    setFocusProject(name)
  }

  // jump from a company name in the About story to that job on the Home page
  const openJob = (company: string) => {
    show('home')
    setFocusJob(company)
  }

  return (
    <div className="pf">
      <TopNav current={page} onNavigate={navigate} />
      <div className="pf-body" ref={bodyRef}>
        {page === 'home' && <Landing focusJob={focusJob} />}
        {page === 'about' && <About onNavigate={navigate} onOpenProject={openProject} onOpenJob={openJob} />}
        {page === 'projects' && <Projects focus={focusProject} />}
        {page === 'contact' && <Contact />}
      </div>
    </div>
  )
}
