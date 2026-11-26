export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true">S</span>
}

export function Wordmark({ mobile = false }: { mobile?: boolean }) {
  return (
    <a className={mobile ? 'mobile-wordmark' : 'wordmark'} href="/" aria-label="Synapse home">
      <BrandMark /> synapse<span className="wordmark-period">.</span>
    </a>
  )
}

export function BrandPanel() {
  return (
    <aside className="brand-panel" aria-label="Synapse welcome">
      <Wordmark />
      <div className="brand-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> YOUR SPACE TO THINK</span>
        <h1>Ideas move<br />better <span>together.</span></h1>
        <p>A calmer place for your conversations, thoughts, and everything in between.</p>
      </div>
      <div className="panel-footer"><span>01 — 03</span><span className="footer-rule" /><span>MAKE ROOM FOR WHAT’S NEXT</span></div>
      <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
    </aside>
  )
}
