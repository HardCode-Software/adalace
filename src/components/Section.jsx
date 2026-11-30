import Reveal from './Reveal.jsx'

// Standard section: optional heading row (title + intro) followed by content.
export default function Section({ id, title, text, flush, children }) {
  return (
    <section id={id} className={flush ? 'flush' : undefined}>
      {title && (
        <Reveal className="head">
          <h2>{title}</h2>
          <p>{text}</p>
        </Reveal>
      )}
      {children}
    </section>
  )
}
