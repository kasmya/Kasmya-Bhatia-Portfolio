import { about } from '../data/content'
import type { PageId } from '../types'

interface Props {
  onNavigate: (page: PageId) => void
  onOpenProject: (name: string) => void
  onOpenJob: (company: string) => void
}

// names in the story become links: projects open their card, companies open that job on Home
const PROJECTS = ['SPEAR', 'RED SEA']
const COMPANIES = ['Amazon', 'Meta']

interface LinkedProps {
  text: string
  onProject: (name: string) => void
  onJob: (company: string) => void
}

function Linked({ text, onProject, onJob }: LinkedProps) {
  const parts = text.split(new RegExp(`\\b(${[...PROJECTS, ...COMPANIES].join('|')})\\b`))
  const seen = new Set<string>() // only the first mention of each name becomes a link
  return (
    <>
      {parts.map((part, i) => {
        const first = !seen.has(part)
        seen.add(part)
        const open = !first ? null : PROJECTS.includes(part) ? onProject : COMPANIES.includes(part) ? onJob : null
        return open ? (
          <button key={i} className="pf-inline-link pf-project-link" onClick={() => open(part)}>
            {part}
          </button>
        ) : (
          part
        )
      })}
    </>
  )
}

export default function About({ onNavigate, onOpenProject, onOpenJob }: Props) {
  const { story } = about

  return (
    <div className="pf-page pf-page-wide pf-essay">
      <section className="pf-essay-section">
        <h2 className="pf-h2">
          About <em>me</em>
        </h2>
        {story.before.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className="pf-then-now">
          {story.photos.map((p, i) => (
            <figure key={p.src}>
              <img src={p.src} alt={p.alt} style={{ objectPosition: p.position }} />
              <figcaption>
                <strong>Figure {i + 1}:</strong> {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        {story.after.map((p) => (
          <p key={p}>
            <Linked text={p} onProject={onOpenProject} onJob={onOpenJob} />
          </p>
        ))}
      </section>

      <figure className="pf-closing-photo">
        <img src={about.closingPhoto.src} alt={about.closingPhoto.alt} />
        <figcaption>
          <strong>Figure {story.photos.length + 1}:</strong> {about.closingPhoto.caption}
        </figcaption>
      </figure>

      <p className="pf-essay-signoff">
        Thanks for reading! If you have any questions or just want to say hi, I'd love to hear from you on
        the{' '}
        <button className="pf-inline-link" onClick={() => onNavigate('contact')}>
          contact page
        </button>
        .
      </p>
    </div>
  )
}
