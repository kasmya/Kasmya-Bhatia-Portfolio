import { useEffect } from 'react'
import { projects } from '../data/content'
import Emphasize from '../components/Emphasize'

type Media = (typeof projects)[number]['media']

function ProjectMedia({ media }: { media: Media }) {
  if (media.kind === 'youtube') {
    return (
      <div className="pf-media pf-video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${media.id}`}
          title={media.title}
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }
  if (media.kind === 'video') {
    return (
      <div className="pf-media pf-video">
        <video src={media.src} title={media.title} controls preload="metadata" playsInline />
      </div>
    )
  }
  return (
    <figure className="pf-media">
      <img src={media.src} alt={media.alt} />
      {media.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  )
}

type Project = (typeof projects)[number]

const projectId = (name: string) => `project-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

function ProjectCard({ p, featured = false }: { p: Project; featured?: boolean }) {
  return (
    <article className={`pf-card${featured ? ' pf-featured' : ''}`} id={projectId(p.name)}>
      <ProjectMedia media={p.media} />
      <div className="pf-card-body">
        {featured && <span className="pf-featured-tag">Featured</span>}
        <div className="pf-row-head">
          <h3 className="pf-h3 pf-project-title">
            {'badge' in p && p.badge && <img className="pf-badge" src={p.badge.src} alt={p.badge.alt} />}
            {p.name}
          </h3>
          <span className="pf-date">{p.date}</span>
        </div>
        <p className="pf-card-sub">{p.subtitle}</p>
        <ul className="pf-bullets">
          {p.bullets.map((b, i) => (
            <li key={i}><Emphasize text={b} /></li>
          ))}
        </ul>
        <div className="pf-tags">
          {p.tech.map((t) => (
            <span className="pf-tag" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Projects({ focus }: { focus?: string | null }) {
  // scroll to (and briefly highlight) a project opened from elsewhere, e.g. the About page
  useEffect(() => {
    if (!focus) return
    const el = document.getElementById(projectId(focus))
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    el.classList.add('is-spotlit')
    const t = setTimeout(() => el.classList.remove('is-spotlit'), 1800)
    return () => clearTimeout(t)
  }, [focus])

  return (
    <div className="pf-page pf-page-wide">
      <h2 className="pf-h2">What I've <em>built</em></h2>
      <div className="pf-grid">
        {projects.map((p) => (
          <ProjectCard key={p.name} p={p} featured={'featured' in p && p.featured} />
        ))}
      </div>
    </div>
  )
}
