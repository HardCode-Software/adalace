import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

export default function Process({ data }) {
  return (
    <Section id="process" title={data.title} text={data.text}>
      <div className="steps">
        {data.steps.map((s, i) => (
          <Reveal className="step" delay={i * 80} key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
