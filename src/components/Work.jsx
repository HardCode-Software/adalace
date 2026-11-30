import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

export default function Work({ data }) {
  return (
    <Section id="work" title={data.title} text={data.text}>
      <div className="cases">
        {data.items.map((c, i) => (
          <Reveal as="article" className="case" delay={i * 80} key={c.title}>
            <small>{c.tag}</small>
            <b>{c.metric}</b>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
