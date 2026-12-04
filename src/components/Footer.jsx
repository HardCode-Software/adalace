import { config } from '../config.js'

export default function Footer({ t }) {
  return (
    <footer>
      <span>{t.footer.rights}</span>
      <span>
        {t.footer.made}
        <a href={config.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="/privacy">{t.meta.lang === 'es' ? 'Privacidad' : 'Privacy'}</a>
      </span>
    </footer>
  )
}
