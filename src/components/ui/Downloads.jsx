import React from 'react'
import Icon from './Icon'

export default function Downloads({ app }) {
  return (
    <div className="app-downloads">
      {app.downloads.map((d) => (
        <a key={d.url} className="primary" href={d.url} download>
          <Icon type="download" />
          <span>{d.platform}{d.size && <small>{d.size}</small>}</span>
        </a>
      ))}
      {app.downloads.length === 0 && <span className="app-soon">Coming soon</span>}
    </div>
  )
}
