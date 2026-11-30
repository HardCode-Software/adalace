import Reveal from './Reveal.jsx'

export default function Stats({ items }) {
  return (
    <section className="stats flush">
      {items.map((s, i) => (
        <Reveal className="stat" delay={i * 80} key={s.label}>
          <b>{s.value}</b>
          <span>{s.label}</span>
        </Reveal>
      ))}
    </section>
  )
}
