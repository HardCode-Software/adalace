import { clients } from '../data/shared.js'

// Pure-CSS infinite marquee: the list is rendered twice and translated by -50%.
export default function Clients({ title }) {
  return (
    <div className="trusted">
      <p>{title}</p>
      <div className="marq">
        <div className="track">
          {[...clients, ...clients].map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
