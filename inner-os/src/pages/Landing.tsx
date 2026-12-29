
import { useEffect } from 'react'
import type { PageId } from '../types'
import { profile, experience } from '../data/content'
import ExperienceTimeline from '../components/ExperienceTimeline'

const achievements = [
  {
    number: '10.00',
    label: 'Semester GPA',
    detail: "Dean's List honoree",
  },
  {
    number: '02×',
    label: 'Student Excellence Award',
    detail: 'Two-time recipient',
  },
  {
    number: '02',
    label: 'Front-end hackathon wins',
    detail: 'Across development competitions',
  },
  {
    number: '04',
    label: 'Co-authored research papers',
    detail: 'Including a Best Research Poster Presentation award',
  },
  {
    number: '140+',
    label: 'LeetCode problems solved',
    detail: 'Across SQL, Python, C++ and Bash',
  },
]

const education = [
  {
    year: '2023',
    title: 'High School Diploma',
    institution: 'Shiv Nadar School, Gurugram',
  },
  {
    year: '2023 — 2027',
    title: 'B.Tech, Computer Science & Engineering',
    institution:
      'Artificial Intelligence and Machine Learning · Manipal University Jaipur',
  },
  {
    year: 'Coming soon... :D',
    title: "Master's adventures",
    institution: 'A new chapter awaits.',
    upcoming: true,
  },
]

const technologies = [
  { name: 'Python', icon: 'python' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'C++', icon: 'cplusplus' },
  { name: 'TensorFlow', icon: 'tensorflow' },
  { name: 'OpenCV', icon: 'opencv' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Git', icon: 'git' },
  { name: 'PostgreSQL', icon: 'postgresql' },
]

interface LandingProps {
  focusJob?: string | null
  onNavigate: (page: PageId) => void
}

export default function Landing({
  focusJob,
  onNavigate,
}: LandingProps) {
  useEffect(() => {
    if (!focusJob) return

    const el = document.querySelector<HTMLElement>(
      `.pf-xp-item[data-org*="${focusJob.toLowerCase()}"]`,
    )

    if (!el) return

    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    el.classList.add('is-spotlit')

    const timer = window.setTimeout(
      () => el.classList.remove('is-spotlit'),
      1800,
    )

    return () => window.clearTimeout(timer)
  }, [focusJob])

  const technologyIcons = [...technologies, ...technologies]

  return (
    <main className="pf-page pf-page-wide pf-home">
      {/* INTRODUCTION */}
      <section className="pf-home-hero" id="introduction">
        <div className="pf-home-hero-copy">
          <p className="pf-home-kicker">A little corner of the internet</p>

          <h1 className="pf-home-title">
            <span className="pf-home-title-intro">Hi, I’m</span>
            <span className="pf-home-title-name">Kasmya Bhatia.</span>
          </h1>

          <p className="pf-home-tagline">
            Software Developer | AI/ML, Cybersecurity & Web Technologies
          </p>

          <div className="pf-home-links">
            <a
              className="pf-home-link pf-home-link-primary"
              href="#about"
            >
              A little about me <span>↗</span>
            </a>

            <button
              className="pf-home-link"
              onClick={() => onNavigate('projects')}
            >
              Explore my projects <span>↗</span>
            </button>

            <a
              className="pf-home-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              Find me on GitHub <span>↗</span>
            </a>
          </div>
        </div>

        <div className="pf-home-hero-visual" aria-label="A small collage of personal photographs and pixel art">
          <div className="pf-home-photo pf-home-photo-portrait">
            <img
              src={`${import.meta.env.BASE_URL}photos/home-portrait.webp`}
              alt="Kasmya Bhatia"
              width="260"
              height="330"
              fetchPriority="high"
            />
          </div>

          <div className="pf-home-photo pf-home-photo-speaking">
            <img
              src={`${import.meta.env.BASE_URL}photos/home-speaking.webp`}
              alt="Kasmya speaking at an AWS Cloud Club event"
              width="420"
              height="280"
              loading="lazy"
              decoding="async"
            />
          </div>

          <img
            className="pf-home-sticker pf-home-sticker-star"
            src={`${import.meta.env.BASE_URL}photos/pixel-star.webp`}
            alt=""
            aria-hidden="true"
            width="54"
            height="54"
            loading="lazy"
            decoding="async"
          />

          <img
            className="pf-home-sticker pf-home-sticker-coder"
            src={`${import.meta.env.BASE_URL}photos/pixel-coder.webp`}
            alt=""
            aria-hidden="true"
            width="180"
            height="180"
            loading="lazy"
            decoding="async"
          />

          <img
            className="pf-home-sticker pf-home-sticker-dog"
            src={`${import.meta.env.BASE_URL}photos/pixel-dog.webp`}
            alt=""
            aria-hidden="true"
            width="52"
            height="52"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      {/* ABOUT INTRODUCTION - RETAINED ON LANDING */}
      <section className="pf-home-about" id="about">
        <div className="pf-home-section-label">
          <span>01 / ABOUT</span>
          <span>A bit of context</span>
        </div>

        <div className="pf-home-about-layout">
          <h2>
            Technology is a broad field,
            <br />
            and so is my work.
          </h2>

          <div className="pf-home-about-copy">
            <p>
              My background is in Computer Science and Engineering,
              specialising in Artificial Intelligence and Machine Learning.
              I'm interested in software development, cybersecurity, data
              science and web technologies. I enjoy building applications
              and finding practical ways to solve problems through technology.
            </p>

            <p>
              I'm also interested in research and technical writing, and have
              contributed to projects across different areas of technology.
              I like exploring new ideas and understanding how different
              fields and technologies connect.
            </p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="pf-home-education" id="education">
        <div className="pf-home-section-label">
          <span>02 / EDUCATION</span>
          <span>A few chapters so far</span>
        </div>

        <div className="pf-home-education-heading">
          <h2>The journey so far...</h2>
          <p>A few points along my academic timeline.</p>
        </div>

        <div className="pf-home-education-list">
          {education.map((item) => (
            <article
              className={`pf-home-education-item${item.upcoming ? ' is-upcoming' : ''}`}
              key={item.year}
            >
              <div className="pf-home-education-marker" />

              <div className="pf-home-education-content">
                <span className="pf-home-education-year">
                  {item.year}
                </span>

                <h3>{item.title}</h3>

                <p>{item.institution}</p>

                {item.upcoming && (
                  <span className="pf-home-education-decoration">
                    to be continued...
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="pf-home-highlights" id="achievements">
        <div className="pf-home-section-label">
          <span>03 / A FEW HIGHLIGHTS</span>
          <span>Things I’m glad I got to do</span>
        </div>

        <div className="pf-home-highlights-heading">
          <h2>A few milestones along the way.</h2>
          <p>
            A mix of academic work, competitions, research and coding.
          </p>
        </div>

        <div className="pf-home-achievement-grid">
          {achievements.map((item) => (
            <article className="pf-home-achievement" key={item.label}>
              <span className="pf-home-achievement-number">
                {item.number}
              </span>
              <h3>{item.label}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY MARQUEE */}
      <section className="pf-home-tech" id="skills">
        <div className="pf-home-tech-heading">
          <div>
            <span className="pf-home-tech-kicker">04 / THINGS I WORK WITH</span>
            <h2>A growing toolkit.</h2>
          </div>
          <p>
            Languages, frameworks and tools I use to bring ideas to life.
          </p>
        </div>

        <div className="pf-home-marquee" aria-label="Technologies">
          <div className="pf-home-marquee-track">
            {technologyIcons.map((item, index) => (
              <div
                className="pf-home-tech-item"
                key={`${item.name}-${index}`}
              >
                <img
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${item.icon}/${item.icon}-original.svg`}
                  alt=""
                  loading="lazy"
                />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEYOND TECHNOLOGY */}
      <section className="pf-home-beyond" id="community">
        <div className="pf-home-section-label">
          <span>05 / BEYOND THE SCREEN</span>
          <span>Life outside the code</span>
        </div>

        <div className="pf-home-beyond-layout">
          <h2>
            There’s more
            <br />
            to what I do.
          </h2>

          <div>
            <p>
              I've been involved in student communities, technical initiatives
              and event organisation. These experiences have given me
              opportunities to collaborate with others, coordinate activities
              and contribute to the wider college tech community.
            </p>

            <p>
              Outside technology, I enjoy running, swimming, cycling,
              sketching and music. I'm a budding polyglot, fluent in English
              and Hindi, and currently learning French.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      {experience.length > 0 && (
        <section className="pf-home-experience" id="experience">
          <div className="pf-home-section-label">
            <span>06 / EXPERIENCE</span>
          </div>
          <ExperienceTimeline />
        </section>
      )}

      {/* CONTACT */}
      <section className="pf-home-contact" id="contact">
        <span className="pf-home-contact-kicker">
          HAVE SOMETHING IN MIND?
        </span>

        <h2>Let’s talk about it.</h2>

        <p>
          Projects, ideas, interesting opportunities or just a good
          conversation. My inbox is open.
        </p>

        <div className="pf-home-contact-links">
          <button
            className="pf-home-link pf-home-link-primary"
            onClick={() => onNavigate('contact')}
          >
            Get in touch <span>↗</span>
          </button>

          <a href={`mailto:${profile.email}`}>
            Send me an email ↗
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            Find me on LinkedIn ↗
          </a>
        </div>
      </section>
    </main>
  )
}
