import React from 'react'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { apps } from '../../data/apps'

export default function Apps() {
  const hasAndroidFile = apps.some((app) => app.downloads.some((d) => /\.apk($|\?)/i.test(d.url)))

  return (
    <section className="section" id="apps">
      <div className="section-head"><span>03 / Apps</span><div /></div>

      <Reveal>
        <div className="section-intro">
          <h2>Apps you can <em>download.</em></h2>
          <div className="section-intro-side">
            <p>Things I've built that you can install and use yourself. Free to download, straight from here.</p>
          </div>
        </div>
      </Reveal>

      <div className="app-list">
        {apps.map((app) => <Reveal key={app.name}><AppRow app={app} /></Reveal>)}
      </div>

      {hasAndroidFile && (
        <p className="app-help">Installing on Android: open the downloaded APK file. If your phone asks, allow your browser to install apps, then tap Install.</p>
      )}
    </section>
  )
}

function AppRow({ app }) {
  const details = [
    app.version && `Version ${app.version}`,
    app.updated && `Updated ${app.updated}`,
    app.requires,
  ].filter(Boolean)

  return (
    <article className="card app-row">
      {app.icon
        ? <img className="app-icon" src={app.icon} alt="" width="88" height="88" loading="lazy" />
        : <span className="app-icon" aria-hidden="true">{app.name[0]}</span>}

      <div className="app-copy">
        <h3>{app.name}</h3>
        <p>{app.desc}</p>
        {details.length > 0 && <p className="app-details">{details.join(' · ')}</p>}
      </div>

      <div className="app-downloads">
        {app.downloads.map((d) => (
          <a key={d.url} className="primary" href={d.url} download>
            <Icon type="download" />
            <span>{d.platform}{d.size && <small>{d.size}</small>}</span>
          </a>
        ))}
        {app.downloads.length === 0 && <span className="app-soon">Coming soon</span>}
      </div>
    </article>
  )
}
