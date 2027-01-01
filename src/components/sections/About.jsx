import React from 'react'
import Reveal from '../ui/Reveal'
import { projects } from '../../data/projects'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-head"><span>01 / About</span><div /></div>
      <div className="about-grid">
        <Reveal direction="left">
          <h2>Learning the craft.<br /><em>Building in public.</em></h2>
          <div className="about-photo"><img src="/assets/musfiq-portrait.webp" alt="Musfiq Hasan" width="880" height="1100" loading="lazy" /></div>
        </Reveal>
        <Reveal direction="right" delay={120}>
          <p className="big-copy">I'm Musfiq Hasan, a Computer Science & Engineering student at RUET in Bangladesh. I build across the stack — from web platforms and mobile apps to data-driven experiments — and I enjoy taking an idea far enough to become something people can actually use.</p>
          <p className="about-copy">I like working from the problem outward: understand what needs to be solved, design the flow, build the system, test the details, then refine. My main focus is full-stack development, with app development and AI/ML as complementary parts of the same toolkit.</p>
          <div className="stats">
            <div><strong>{String(projects.length).padStart(2, '0')}</strong><span>Featured<br />projects</span></div>
            <div><strong>20+</strong><span>Tools &<br />technologies</span></div>
            <div><strong>2028</strong><span>Expected<br />graduation</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
