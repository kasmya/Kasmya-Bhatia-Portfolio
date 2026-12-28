import { useState, type FormEvent } from 'react'
import { profile } from '../data/content'

const LINKS = [
  { label: 'Email', detail: profile.email, href: `mailto:${profile.email}`, icon: '/inner-os/sf/logo-email.png' },
  { label: 'LinkedIn', detail: "Let's connect", href: profile.linkedin, icon: '/inner-os/sf/logo-linkedin.png' },
  { label: 'GitHub', detail: profile.github.replace('https://', ''), href: profile.github, icon: '/inner-os/sf/logo-github.png' },
]

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  // Netlify Forms: post the fields (plus the form's name) as a URL-encoded body.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>)
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="pf-page pf-page-wide">
      <div className="pf-contact-layout">
        <div>
          <h2 className="pf-h2">Let's <em>talk</em></h2>
          <p className="pf-lede">
            Whether it's an opportunity, a project idea, or you just want to say hi, my inbox is always open.
          </p>

          {/* The form always keeps its space, so the layout and photo never change size;
              the thank-you card sits on top of it once a message is sent. */}
          <div className="pf-form-wrap">
            <form
              className="pf-form"
              name="contact"
              onSubmit={onSubmit}
              aria-hidden={status === 'sent'}
              style={status === 'sent' ? { visibility: 'hidden' } : undefined}
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="pf-honeypot" aria-hidden="true">
                <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
              </p>
              <label className="pf-field">
                <span>Name</span>
                <input type="text" name="name" placeholder="Alice" autoComplete="name" required />
              </label>
              <label className="pf-field">
                <span>Email</span>
                <input type="email" name="email" placeholder="alice@company.com" autoComplete="email" required />
              </label>
              <label className="pf-field">
                <span>Message</span>
                <textarea name="message" rows={4} placeholder="I think you'd be a great fit for the position! Let's talk." required />
              </label>
              <button className="pf-btn pf-btn-primary pf-submit" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {status === 'error' && (
                <p className="pf-form-error" role="alert">
                  Couldn't send that. Please email me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              )}
            </form>
            {status === 'sent' && (
              <div className="pf-form-done" role="status">
                <strong>Thanks for reaching out!</strong>
                <span>Your message is on its way. I'll get back to you soon.</span>
                <button className="pf-btn" onClick={() => setStatus('idle')}>Send another</button>
              </div>
            )}
          </div>
        </div>

        <div className="pf-contact-photo-wrap">
        <img
          className="pf-contact-photo"
          src="/inner-os/photos/contact-travel.jpg"
          alt="Jevan standing on a grand marble staircase"
        />
        </div>
      </div>

      <div className="pf-link-cards">
        {LINKS.map((l) => (
          <a
            key={l.label}
            className="pf-link-card"
            href={l.href}
            target={l.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
          >
            <span className="pf-link-icon"><img src={l.icon} alt="" /></span>
            <span className="pf-link-text">
              <strong>{l.label}</strong>
              <span>{l.detail}</span>
            </span>
            <span className="pf-link-arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </div>
  )
}
