import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { techs } from '../data/techs.js'

const CATEGORIES = ['backend', 'frontend', 'data', 'infra', 'security', 'ai']

// Hand-drawn stroke icons for entries that have no brand logo.
const FALLBACK = {
  cup: <path d="M4 9h12v5a5 5 0 01-5 5H9a5 5 0 01-5-5V9zM16 10h2a2.5 2.5 0 010 5h-2M8 3c0 1.5 1.5 1.5 1.5 3M12 3c0 1.5 1.5 1.5 1.5 3" />,
  eye: (<><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>),
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
}

// Dark brand colors would vanish on the dark theme, so those fall back to the text color.
function brandColor(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance < 0.25 ? 'currentColor' : `#${hex}`
}

function Logo({ tech }) {
  if (!tech.path) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {FALLBACK[tech.icon]}
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill={brandColor(tech.hex)} aria-hidden="true">
      <path d={tech.path} />
    </svg>
  )
}

// Technologies grouped by area, one card per area.
export default function Stack({ data }) {
  return (
    <Section title={data.title} text={data.text} flush>
      <div className="stackgrid">
        {CATEGORIES.map((cat, i) => (
          <Reveal className="stackcard" delay={i * 70} key={cat}>
            <h3>{data.categories[cat]}</h3>
            <div className="chips">
              {techs.filter((t) => t.category === cat).map((tech) => (
                <span key={tech.name}><Logo tech={tech} />{tech.name}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
