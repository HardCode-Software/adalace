import { useEffect, useRef, useState } from 'react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { showcase } from '../data/shared.js'

// Browser-style frame with a screenshot and tabs to switch between screens.
function Shots({ name, shots, labels, zoomLabel, originalSizeLabel, fitScreenLabel, closeLabel }) {
  const [active, setActive] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [isFullSize, setIsFullSize] = useState(false)
  const sizeRef = useRef(null)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  const openZoom = () => {
    setIsFullSize(false)
    setIsZoomed(true)
  }
  const closeZoom = () => {
    setIsFullSize(false)
    setIsZoomed(false)
  }

  useEffect(() => {
    if (!isZoomed) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeZoom()
      } else if (event.key === 'Tab') {
        if (event.shiftKey && document.activeElement === sizeRef.current) {
          event.preventDefault()
          closeRef.current?.focus()
        } else if (!event.shiftKey && document.activeElement === closeRef.current) {
          event.preventDefault()
          sizeRef.current?.focus()
        }
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      triggerRef.current?.focus()
    }
  }, [isZoomed])

  return (
    <div className="shots">
      <div className="frame" role="tabpanel" id={`${slug}-shot-panel`} aria-labelledby={`${slug}-shot-tab-${active}`}>
        <div className="bar"><i /><i /><i /><span>{name}</span></div>
        <button
          ref={triggerRef}
          className="frame-image-button"
          type="button"
          aria-label={`${zoomLabel}: ${labels[active]}`}
          onClick={openZoom}
        >
          <img src={shots[active]} alt={`${name}: ${labels[active]}`} loading="lazy" />
        </button>
      </div>
      <button className="shot-zoom" type="button" onClick={openZoom}>
        {zoomLabel}: {labels[active]}
      </button>
      <div className="tabs" role="tablist" aria-label={`${name} screenshots`}>
        {labels.map((label, i) => (
          <button
            key={label}
            id={`${slug}-shot-tab-${i}`}
            aria-controls={`${slug}-shot-panel`}
            role="tab"
            aria-selected={i === active}
            className={i === active ? 'on' : ''}
            onClick={() => setActive(i)}
          >
            {label}
          </button>
        ))}
      </div>
      {isZoomed && (
        <div className={`shot-lightbox${isFullSize ? ' full-size' : ''}`} role="dialog" aria-modal="true" aria-label={`${name}: ${labels[active]}`} onClick={(event) => {
          if (event.target === event.currentTarget) closeZoom()
        }}>
          <button ref={sizeRef} className="shot-lightbox-size" type="button" onClick={() => setIsFullSize(!isFullSize)}>
            {isFullSize ? fitScreenLabel : originalSizeLabel}
          </button>
          <button ref={closeRef} className="shot-lightbox-close" type="button" aria-label={closeLabel} onClick={closeZoom}>
            <span aria-hidden="true">×</span>
          </button>
          <img src={shots[active]} alt={`${name}: ${labels[active]}`} />
        </div>
      )}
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
                <a className="btn" href={p.href || '#contact'}>{t.cta || data.cta}</a>
              </div>
              <Shots name={p.name} shots={p.shots} labels={t.shots} zoomLabel={data.zoom} originalSizeLabel={data.originalSize} fitScreenLabel={data.fitScreen} closeLabel={data.close} />
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
