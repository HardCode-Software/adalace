import { useState } from 'react'

export default function Nav({ t, lang, setLang, theme, toggleTheme, teamPage = false }) {
  const [open, setOpen] = useState(false)
  const links = ['products', 'services', 'work', 'process', 'team', 'faq']
  const other = lang === 'en' ? 'es' : 'en'
  const hrefFor = (id) => {
    if (id === 'team') return '/team'
    return teamPage ? `/#${id}` : `#${id}`
  }

  return (
    <nav className={open ? 'open' : ''}>
      <a className="logo" href={teamPage ? '/' : '#top'}>adalace<i>.</i></a>

      <ul>
        {links.map((id) => (
          <li key={id}>
            <a
              href={hrefFor(id)}
              aria-current={teamPage && id === 'team' ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {t.nav[id]}
            </a>
          </li>
        ))}
      </ul>

      <div className="navr">
        <button className="pill" onClick={() => setLang(other)} aria-label={`Switch language to ${other.toUpperCase()}`}>
          {other.toUpperCase()}
        </button>
        <button className="pill round" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <a className="btn hide-sm" href={teamPage ? '/#contact' : '#contact'}>{t.nav.cta}</a>
        <button className="pill round burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t.nav.menu}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  )
}
