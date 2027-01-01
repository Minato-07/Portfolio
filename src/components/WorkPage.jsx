import React from 'react'
import Icon from './ui/Icon'
import { projects } from '../data/projects'

export default function WorkPage() {
  return (
    <main className="work-page">
      <div className="work-page-intro">
        <p className="eyebrow">Project archive</p>
        <h1>Work worth <em>exploring.</em></h1>
        <p className="lead">A closer look at the products and experiments behind the portfolio, and the technology in each build.</p>
      </div>

      <div className="card-grid">
        {projects.map((p, i) => (
          <article key={p.slug} id={p.slug} className="card work-card">
            <div className="card-top"><span>0{i + 1}</span><span>{p.tag}</span></div>
            <div className="card-image"><img src={p.image} alt={`${p.title} preview`} width="1200" height="700" /></div>
            <h2>{p.title}</h2>
            <p>{p.long}</p>
            <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            {(p.demo || p.github) && (
              <div className="card-links">
                {p.demo && <a className="outline-btn" href={p.demo} target="_blank" rel="noreferrer">Live demo <Icon type="external" size={14} /></a>}
                {p.github && <a className="outline-btn" href={p.github} target="_blank" rel="noreferrer">Source code <Icon type="github" size={14} /></a>}
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  )
}
