import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { techs } from '../data/techs.js'

// Dark brand colors would vanish on the dark theme, so those fall back to the text color.
function brandColor(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance < 0.25 ? 'currentColor' : `#${hex}`
}

function Logo({ tech }) {
  if (!tech.path) {
    // Fallback for brands without an icon in simple-icons (e.g. AWS).
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 18a4.5 4.5 0 01-.6-8.96A6 6 0 0118 8.5a4.8 4.8 0 01-.5 9.5z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill={brandColor(tech.hex)} aria-hidden="true">
      <path d={tech.path} />
    </svg>
  )
}

export default function Stack({ data }) {
  return (
    <Section title={data.title} text={data.text} flush>
      <Reveal className="chips">
        {techs.map((tech) => (
          <span key={tech.name}>
            <Logo tech={tech} />
            {tech.name}
          </span>
        ))}
      </Reveal>
    </Section>
  )
}
