import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { config } from '../config.js'

export default function Contact({ t }) {
  const c = t.contact
  const [status, setStatus] = useState('idle') // idle | sending | ok | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok) throw new Error(res.statusText)
      form.reset()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="flush">
      <Reveal className="cta">
        <h2>{c.title}</h2>
        <p>{c.text}</p>
        <form onSubmit={handleSubmit}>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
          <input name="name" placeholder={c.name} aria-label={c.name} required />
          <input name="email" type="email" placeholder={c.email} aria-label={c.email} required />
          <textarea name="message" rows={4} placeholder={c.message} aria-label={c.message} required />
          <button className="btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? c.sending : c.send}
          </button>
          <p className="status" role="status">
            {status === 'ok' && c.ok}
            {status === 'error' && c.error}
          </p>
        </form>
        <a className="mail" href={`mailto:${config.email}`}>{c.or} {config.email}</a>
      </Reveal>
    </section>
  )
}