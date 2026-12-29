
import { useEffect, useState } from 'react'
import { projects, profile } from '../data/content'
import Emphasize from '../components/Emphasize'
import './ProjectsMedia.css'

type Media = (typeof projects)[number]['media']
type Project = (typeof projects)[number]

const projectId = (name: string) =>
  `project-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

function ProjectMedia({ media, projectName }: { media: Media; projectName: string }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  const normalizedName = projectName.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  let mediaItems: Media[] = [media]

  if (projectName === 'FedCL-NIDS') {
    mediaItems = [
      {
        kind: 'image',
        src: '/inner-os/photos/fedcl-nids-architecture.png',
        alt: 'FedCL-NIDS federated threat detection architecture showing four clients, local detection, YARA rule generation, federated coordination, validation and 3-of-4 voting.',
        caption: 'FedCL-NIDS · Federated Threat Detection Architecture',
      },
    ]
  }

  if (projectName === 'EcoBudget') {
    mediaItems = [
      {
        kind: 'image',
        src: '/inner-os/photos/ecobudget-architecture.webp',
        alt: 'EcoBudget system architecture diagram.',
        caption: 'EcoBudget · System Architecture',
      },
      {
        kind: 'image',
        src: '/inner-os/photos/ecobudget-poster.JPG',
        alt: 'EcoBudget research poster presented at IC5G 2026.',
        caption: 'EcoBudget · Research Poster, IC5G 2026',
      },
    ]
  }

  const activeMedia = mediaItems[activeIndex]
  const isImage = activeMedia.kind === 'image'

  useEffect(() => {
    if (!isZoomed) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsZoomed(false)
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) => (current - 1 + mediaItems.length) % mediaItems.length)
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) => (current + 1) % mediaItems.length)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isZoomed, mediaItems.length])

  if (activeMedia.kind === 'youtube') {
    return (
      <figure className="pf-project-media">
        <div className="pf-project-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${activeMedia.id}`}
            title={activeMedia.title}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
        {activeMedia.title && <figcaption>{activeMedia.title}</figcaption>}
      </figure>
    )
  }

  if (activeMedia.kind === 'video') {
    return (
      <figure className="pf-project-media">
        <div className="pf-project-video">
          <video
            src={activeMedia.src}
            title={activeMedia.title}
            controls
            preload="metadata"
            playsInline
          />
        </div>
        {activeMedia.title && <figcaption>{activeMedia.title}</figcaption>}
      </figure>
    )
  }

  return (
    <>
      <figure className={`pf-project-media pf-project-media-${normalizedName}`}>
        <div className="pf-project-image-frame">
          <img
            className="pf-project-image"
            src={activeMedia.src}
            alt={activeMedia.alt}
            loading="lazy"
            decoding="async"
          />

          <button
            type="button"
            className="pf-project-zoom"
            onClick={() => setIsZoomed(true)}
            aria-label={`Zoom in on ${projectName} image`}
            title="View full size"
          >
            <span aria-hidden="true">⤢</span>
            <span>Zoom</span>
          </button>
        </div>

        {activeMedia.caption && (
          <figcaption className="pf-project-caption">
            {activeMedia.caption}
          </figcaption>
        )}

        {mediaItems.length > 1 && (
          <div className="pf-project-carousel-controls">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((current) => (current - 1 + mediaItems.length) % mediaItems.length)
              }
              aria-label="Previous EcoBudget image"
            >
              ←
            </button>

            <span>
              {activeIndex + 1} / {mediaItems.length}
            </span>

            <button
              type="button"
              onClick={() => setActiveIndex((current) => (current + 1) % mediaItems.length)}
              aria-label="Next EcoBudget image"
            >
              →
            </button>
          </div>
        )}
      </figure>

      {isZoomed && isImage && (
        <div
          className="pf-project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} image preview`}
          onClick={() => setIsZoomed(false)}
        >
          <button
            type="button"
            className="pf-project-lightbox-close"
            onClick={() => setIsZoomed(false)}
            aria-label="Close image preview"
          >
            ×
          </button>

          <div
            className="pf-project-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={activeMedia.src}
              alt={activeMedia.alt}
              className="pf-project-lightbox-image"
            />
            {activeMedia.caption && (
              <p className="pf-project-lightbox-caption">{activeMedia.caption}</p>
            )}
          </div>

          {mediaItems.length > 1 && (
            <>
              <button
                type="button"
                className="pf-project-lightbox-arrow is-left"
                onClick={() =>
                  setActiveIndex((current) => (current - 1 + mediaItems.length) % mediaItems.length)
                }
                aria-label="Previous image"
              >
                ←
              </button>
              <button
                type="button"
                className="pf-project-lightbox-arrow is-right"
                onClick={() => setActiveIndex((current) => (current + 1) % mediaItems.length)}
                aria-label="Next image"
              >
                →
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="pf-project-actions">
      {project.repo && (
        <a className="pf-project-link" href={project.repo} target="_blank" rel="noreferrer">
          View source code on GitHub ↗
        </a>
      )}
      {project.store && (
        <a className="pf-project-link" href={project.store} target="_blank" rel="noreferrer">
          Download from Microsoft Edge Add-ons ↗
        </a>
      )}
      {project.name === 'FedCL-NIDS' && (
        <a
          className="pf-project-link"
          href="https://doi.org/10.1109/GSEACT68539.2026.11620194"
          target="_blank"
          rel="noreferrer"
        >
          Read IEEE research paper ↗
        </a>
      )}
    </div>
  )
}

function ProjectSection({ project, index }: { project: Project; index: number }) {
  const isResearchUnderReview = project.name === 'KYRION'
  const isAwardWinner = project.name === 'EcoBudget'

  return (
    <article
      className={`pf-project-section pf-project-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
      id={projectId(project.name)}
    >
      <div className="pf-project-heading">
        <span className="pf-project-number">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="pf-project-title">{project.name}</h3>
      </div>

      <div className="pf-project-meta">
        <p className="pf-project-subtitle">{project.subtitle}</p>
        {(isResearchUnderReview || isAwardWinner || project.name === 'FedCL-NIDS') && (
          <span className={`pf-project-status ${isResearchUnderReview ? 'is-review' : 'is-highlight'}`}>
            {isResearchUnderReview
              ? 'IEEE conference submission · Under review'
              : isAwardWinner
                ? '1st Place · IC5G 2026'
                : 'IEEE research publication · 2026'}
          </span>
        )}
      </div>

      <div className="pf-project-content">
        <div className="pf-project-description">
          <ul className="pf-project-bullets">
            {project.bullets.map((bullet, bulletIndex) => (
              <li key={bulletIndex}>
                <Emphasize text={bullet} />
              </li>
            ))}
          </ul>

          <div className="pf-project-tech">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <ProjectLinks project={project} />
        </div>

        <div className="pf-project-visual">
          <ProjectMedia media={project.media} projectName={project.name} />
        </div>
      </div>
    </article>
  )
}

export default function Projects({ focus }: { focus?: string | null }) {
  useEffect(() => {
    if (!focus) return

    const element = document.getElementById(projectId(focus))
    if (!element) return

    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    element.classList.add('is-spotlit')

    const timer = window.setTimeout(
      () => element.classList.remove('is-spotlit'),
      1800,
    )

    return () => window.clearTimeout(timer)
  }, [focus])

  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <main className="pf-page pf-page-wide pf-projects-page">
      <header className="pf-projects-intro">
        <h2 className="pf-h2">
          Selected <em>work</em>
        </h2>
        <p>A collection of applications, experiments, research and tools I've worked on.</p>
      </header>

      <div className="pf-project-list">
        {featuredProjects.map((project, index) => (
          <ProjectSection key={project.name} project={project} index={index} />
        ))}
      </div>

      <footer className="pf-projects-footer">
        <h3>Want to explore more?</h3>
        <p>Find more experiments, repositories and work on GitHub.</p>
        <a href={profile.github} target="_blank" rel="noreferrer">
          Explore all repositories ↗
        </a>
      </footer>
    </main>
  )
}
