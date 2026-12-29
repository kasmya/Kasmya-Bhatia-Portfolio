
import { useEffect, useRef, useState } from 'react'
import type { PageId } from './types'

import TopNav from './components/TopNav'
import Landing from './pages/Landing'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

import './portfolio.css'
import { listen, post } from './sync'

export default function Showcase() {
  const [page, setPage] = useState<PageId>('home')

  const bodyRef = useRef<HTMLDivElement>(null)
  const pageRef = useRef(page)

  useEffect(() => {
    pageRef.current = page
  }, [page])

  useEffect(() => {
    const stop = listen((msg) => {
      if (msg.type === 'page-hello') {
        post({ type: 'page', page: pageRef.current })
      }

      if (msg.type === 'page' && msg.page !== pageRef.current) {
        setPage(msg.page)
        bodyRef.current?.scrollTo(0, 0)
      }
    })

    post({ type: 'page-hello' })

    return stop
  }, [])

  const navigate = (next: PageId) => {
    setPage(next)
    post({ type: 'page', page: next })
    bodyRef.current?.scrollTo(0, 0)
  }

  return (
    <div className="pf">
      <TopNav current={page} onNavigate={navigate} />

      <div className="pf-body" ref={bodyRef}>
        {page === 'home' && (
          <Landing onNavigate={navigate} />
        )}

        {page === 'projects' && <Projects />}

        {page === 'contact' && <Contact />}
      </div>
    </div>
  )
}
