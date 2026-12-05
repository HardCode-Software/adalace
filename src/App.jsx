import { useEffect } from 'react'
import { content } from './data/content.js'
import { usePersistentState } from './hooks/usePersistentState.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import ProductShowcase from './components/ProductShowcase.jsx'
import Products from './components/Products.jsx'
import Stats from './components/Stats.jsx'
import Work from './components/Work.jsx'
import Stack from './components/Stack.jsx'
import Process from './components/Process.jsx'
import Quotes from './components/Quotes.jsx'
import Team from './components/Team.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const prefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches

export default function App() {
  // Language defaults to the browser's; theme defaults to the OS setting.
  const [lang, setLang] = usePersistentState('lang', () => (navigator.language.startsWith('es') ? 'es' : 'en'))
  const [theme, setTheme] = usePersistentState('theme', () => (prefersDark() ? 'dark' : 'light'))
  const t = content[lang] ?? content.en

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = t.meta.lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]').setAttribute('content', t.meta.description)
    document.querySelector('meta[property="og:title"]').setAttribute('content', t.meta.title)
    document.querySelector('meta[property="og:description"]').setAttribute('content', t.meta.description)
    document.querySelector('meta[property="og:image:alt"]').setAttribute('content', t.meta.imageAlt)
    document.querySelector('meta[name="twitter:title"]').setAttribute('content', t.meta.title)
    document.querySelector('meta[name="twitter:description"]').setAttribute('content', t.meta.description)
    document.querySelector('meta[name="twitter:image:alt"]').setAttribute('content', t.meta.imageAlt)
  }, [t])

  return (
    <>
      <div className="wrap">
        <Nav t={t} lang={lang} setLang={setLang} theme={theme} toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
        <Hero t={t} />
      </div>
      <main className="wrap">
        <ProductShowcase data={t.showcase} />
        <Products data={t.products} />
        <Stats items={t.stats} />
        <Work data={t.work} />
        <Stack data={t.stack} />
        <Process data={t.process} />
        <Quotes items={t.quotes} />
        <Team data={t.team} />
        <Faq data={t.faq} />
        <Contact t={t} />
      </main>
      <div className="wrap"><Footer t={t} /></div>
    </>
  )
}
