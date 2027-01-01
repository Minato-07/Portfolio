import React from 'react'
import Icon from './ui/Icon'

export default function NotFound({ navigate }) {
  return (
    <main className="not-found">
      <p className="eyebrow">Error 404</p>
      <h1>This page <em>doesn't exist.</em></h1>
      <p className="lead">The link may be old or mistyped. Everything on this site can be reached from the home page.</p>
      <div className="hero-actions">
        <button className="primary" onClick={() => navigate('/')}>Go to home page <Icon type="arrow" /></button>
        <button className="text-btn" onClick={() => navigate('/work')}>See my work <span>→</span></button>
      </div>
    </main>
  )
}
