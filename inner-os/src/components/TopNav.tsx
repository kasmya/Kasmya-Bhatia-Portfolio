
import type { PageId } from '../types'
import { profile } from '../data/content'

const TABS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

interface Props {
  current: PageId
  onNavigate: (page: PageId) => void
}

export default function TopNav({ current, onNavigate }: Props) {
  return (
    <nav className="pf-nav">
      <button
        className="pf-brand"
        onClick={() => onNavigate('home')}
      >
        {profile.name.split(' ')[0]}'s Portfolio
      </button>

      <div className="pf-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`pf-tab${current === tab.id ? ' is-active' : ''}`}
            onClick={() => onNavigate(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <a
        className="pf-btn pf-btn-primary pf-btn-sm"
        href="/inner-os/resume.pdf"
        target="_blank"
        rel="noreferrer"
      >
        Resume
      </a>
    </nav>
  )
}
