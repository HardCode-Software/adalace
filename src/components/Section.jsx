import Reveal from './Reveal.jsx'

// Standard section: optional heading row (title + intro) followed by content.
export default function Section({ id, title, text, flush, titleAs = 'h2', children }) {
  const Heading = titleAs

  return (
    <section id={id} className={flush ? 'flush' : undefined}>
      {title && (
        <Reveal className="head">
          <Heading>{title}</Heading>
          <p>{text}</p>
        </Reveal>
      )}
      {children}
    </section>
  )
}
