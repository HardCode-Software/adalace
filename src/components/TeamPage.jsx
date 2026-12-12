import { useEffect } from 'react'
import { content } from '../data/content.js'
import { usePersistentState } from '../hooks/usePersistentState.js'
import Footer from './Footer.jsx'
import Nav from './Nav.jsx'
import Team from './Team.jsx'

const prefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches

export default function TeamPage() {
  const [lang, setLang] = usePersistentState('lang', () => (navigator.language.startsWith('es') ? 'es' : 'en'))
  const [theme, setTheme] = usePersistentState('theme', () => (prefersDark() ? 'dark' : 'light'))
  const t = content[lang] ?? content.en

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = t.meta.lang
    document.title = `${t.team.title} | adalace`
  }, [t])

  return (
    <>
      <div className="wrap">
        <Nav
          t={t}
          lang={lang}
          setLang={setLang}
          theme={theme}
          toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          teamPage
        />
      </div>
      <main className="wrap">
        <Team data={t.team} titleAs="h1" />
      </main>
      <div className="wrap"><Footer t={t} /></div>
    </>
  )
}
