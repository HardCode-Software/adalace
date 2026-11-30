import Section from './Section.jsx'

export default function Faq({ data }) {
  return (
    <Section id="faq" title={data.title} text={data.text} flush>
      <div className="faq">
        {data.items.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
