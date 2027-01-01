import React from 'react'
import Icon from '../ui/Icon'

export default function Hero({ navigate }) {
  return (
    <section className="hero" id="home">
      <div className="gradient-blob gradient-blob-a" aria-hidden="true" />
      <div className="gradient-blob gradient-blob-b" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-copy">
        <p className="eyebrow"><span className="pulse" /> Full stack development · App development · AI / ML</p>
        <h1>I turn <em>ideas</em><br />into products.</h1>
        <p className="lead">I'm a Computer Science & Engineering student at RUET, building full-stack web products, mobile applications and AI/ML projects. I care about clear interfaces, solid systems and software that feels considered from the first interaction to the last.</p>
        <div className="hero-actions">
          <button className="primary" onClick={() => navigate('/', 'projects')}>Explore my work <Icon type="arrow" /></button>
          <a className="text-btn" href="/assets/musfiq-hasan-cv-placeholder.pdf" download>Download CV <span>↓</span></a>
          <button className="text-btn" onClick={() => navigate('/', 'contact')}>Let's talk <span>↗</span></button>
        </div>
      </div>

      <div className="scroll-note" aria-hidden="true"><span>Scroll to explore</span><i /></div>
    </section>
  )
}
