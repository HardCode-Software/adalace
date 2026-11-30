import { useState } from 'react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { showcase } from '../data/shared.js'

// Browser-style frame with a screenshot and tabs to switch between screens.
function Shots({ name, shots, labels }) {
  const [active, setActive] = useState(0)
  return (
    <div className="shots">
      <div className="frame">
        <div className="bar"><i /><i /><i /><span>{name}</span></div>
        <img src={shots[active]} alt={`${name}: ${labels[active]}`} loading="lazy" />
      </div>
      <div className="tabs" role="tablist">
        {labels.map((label, i) => (
          <button key={label} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => setActive(i)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ProductShowcase({ data }) {
  return (
    <Section id="products" title={data.title} text={data.text}>
      <div className="showcase">
        {showcase.map((p, i) => {
          const t = data.items[p.id]
          return (
            <Reveal className={`pshow${i % 2 ? ' flip' : ''}`} key={p.id}>
              <div className="ptext">
                <span className="kind">{t.kind}</span>
                <h3>{p.name}</h3>
                <p className="tag">{t.tagline}</p>
                <p>{t.text}</p>
                <ul>{t.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <a className="btn" href="#contact">{data.cta}</a>
              </div>
              <Shots name={p.name} shots={p.shots} labels={t.shots} />
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
