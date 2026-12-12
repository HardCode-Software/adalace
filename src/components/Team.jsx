import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { team } from '../data/shared.js'

export default function Team({ data, titleAs = 'h2' }) {
  return (
    <Section id="team" title={data.title} text={data.text} titleAs={titleAs}>
      <div className="team">
        {team.map((m, i) => (
          <Reveal as="article" className="card" delay={i * 80} key={m.id}>
            <div className="ph"><img src={m.photo} alt={m.name} loading="lazy" /></div>
            <div>
              <h3>{m.name}</h3>
              <em>{data.members[m.id].role}</em>
              <p>{data.members[m.id].bio}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
