const LOG = ['npm run test', 'build · 42s', 'deploy --prod']

// Decorative "deployment" card that gives the hero some personality.
function Terminal({ live }) {
  return (
    <div className="terminal" aria-hidden="true">
      <div className="dots"><i /><i /><i /></div>
      <p><span className="dim">$</span> adalace ship</p>
      {LOG.map((l) => (
        <p key={l}><span className="ok">✓</span> {l}</p>
      ))}
      <p className="live"><span className="pulse" /> {live}</p>
    </div>
  )
}

export default function Hero({ t }) {
  return (
    <header className="hero" id="top">
      <div className="glow" aria-hidden="true" />
      <div className="hero-copy">
        <h1>{t.hero.line1} <span>{t.hero.line2}</span></h1>
        <p>{t.hero.text}</p>
        <div className="row">
          <a className="btn" href="#contact">{t.hero.primary}</a>
          <a className="btn ghost" href="#products">{t.hero.secondary}</a>
        </div>
      </div>
      <Terminal live={t.terminal.live} />
    </header>
  )
}
