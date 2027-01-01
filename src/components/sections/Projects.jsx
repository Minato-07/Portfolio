import React from 'react'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { projects } from '../../data/projects'

export default function Projects({ navigate }) {
  const open = (sectionId) => (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    navigate('/work', sectionId)
  }

  return (
    <section className="section" id="projects">
      <div className="section-head"><span>02 / Selected work</span><div /></div>

      <Reveal>
        <div className="section-intro">
          <h2>From idea to <em>working software.</em></h2>
          <div className="section-intro-side">
            <p>A focused set of projects spanning full-stack web, mobile development and machine learning — built to solve practical problems and sharpen the craft.</p>
            <a className="outline-btn" href="/work" onClick={open()}>Explore all work <Icon type="arrow" size={16} /></a>
          </div>
        </div>
      </Reveal>

      <div className="card-grid">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 80} direction={i % 2 ? 'right' : 'left'}>
            <article className="card project-card">
              <div className="card-top"><span>0{i + 1}</span><span>{p.tag}</span></div>
              <div className="card-image"><img src={p.image} alt={`${p.title} preview`} width="1200" height="700" loading="lazy" /></div>
              <div className="project-card-body">
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
                <a className="project-arrow" href="/work" onClick={open(p.slug)} aria-label={`More about ${p.title}`}>
                  <Icon type="arrow" size={18} />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
