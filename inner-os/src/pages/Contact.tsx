
import { useState, type FormEvent } from 'react'
import { profile } from '../data/content'

const LINKS = [
  { label: 'Email', detail: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', detail: 'Connect professionally', href: profile.linkedin },
  { label: 'GitHub', detail: 'Explore my projects', href: profile.github },
  { label: 'LeetCode', detail: 'Coding profile', href: profile.leetcode },
  ...(profile.medium
    ? [{ label: 'Medium', detail: 'Articles and writing', href: profile.medium }]
    : []),
]

export default function Contact() {
  const [browserOpen, setBrowserOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    )

    window.location.href =
      `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <main className="pf-page pf-page-wide pf-contact-page">
      <h2 className="pf-h2">
        Let's <em>talk</em>
      </h2>

      <p className="pf-lede">
        Have an opportunity, a project in mind, or just want to connect?
        I'd love to hear from you.
      </p>

      <section className="pf-contact-more">
        <button
          type="button"
          className="pf-contact-browser-trigger"
          onClick={() => setBrowserOpen(true)}
        >
          More ways to contact me ↗
        </button>
      </section>

      <section className="pf-contact-form-section">
        <h3>Leave a message</h3>

        <form className="pf-guestbook-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            Your email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Your message
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a message..."
              rows={4}
              required
            />
          </label>

          <button type="submit" className="pf-contact-submit">
            Send a message ↗
          </button>

          <p className="pf-contact-note">
            Your email application will open with your message ready to send.
          </p>
        </form>
      </section>

      {browserOpen && (
        <div
          className="pf-browser-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBrowserOpen(false)
          }}
        >
          <section
            className="pf-safari-window"
            role="dialog"
            aria-modal="true"
            aria-label="More ways to contact me"
          >
            <header className="pf-safari-toolbar">
              <div className="pf-safari-controls">
                <button
                  type="button"
                  aria-label="Close popup"
                  onClick={() => setBrowserOpen(false)}
                />
                <span />
                <span />
              </div>

              <div className="pf-safari-address">
                <span>🔒</span>
                <span>connect.kasmya</span>
              </div>

              <button
                type="button"
                className="pf-safari-close"
                aria-label="Close popup"
                onClick={() => setBrowserOpen(false)}
              >
                ×
              </button>
            </header>

            <div className="pf-safari-content">
              <p className="pf-safari-eyebrow">
                FIND ME ELSEWHERE
              </p>

              <h3>Let's connect <em>somewhere.</em></h3>

              <p className="pf-safari-description">
                Pick whichever platform works best for you.
              </p>

              <div className="pf-safari-links">
                {LINKS.map((link, index) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    <span className="pf-safari-link-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="pf-safari-link-info">
                      <strong>{link.label}</strong>
                      <small>{link.detail}</small>
                    </span>

                    <span className="pf-safari-link-arrow">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
