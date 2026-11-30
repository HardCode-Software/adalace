import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

export default function Quotes({ items }) {
  return (
    <Section flush>
      <div className="quotes">
        {items.map((q, i) => (
          <Reveal as="blockquote" className="quote" delay={i * 100} key={q.author}>
            <p>“{q.text}”</p>
            <span>{q.author}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
