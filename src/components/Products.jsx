import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

export default function Products({ data }) {
  return (
    <Section id="products" title={data.title} text={data.text}>
      <div className="prods">
        {data.items.map((p, i) => (
          <Reveal as="article" className="prod" delay={i * 60} key={p.title}>
            <Icon name={p.icon} />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
