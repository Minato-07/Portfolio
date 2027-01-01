import React from 'react'
import Icon from '../ui/Icon'
import { navigation } from '../../data/navigation'

export default function Header({ scrolled, menu, setMenu, go }) {
  return (
    <header className={`${scrolled ? 'scrolled ' : ''}${menu ? 'menu-open' : ''}`}>
      <button className="brand" onClick={() => go()} aria-label="Musfiq Hasan, go to home page">
        <span className="brand-mark">MH</span>
        <span className="brand-copy">
          <strong>Musfiq Hasan</strong>
          <small>Full Stack · App · AI/ML</small>
        </span>
      </button>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map(({ id, label }) => <button key={id} onClick={() => go(id)}>{label}</button>)}
      </nav>

      <div className="header-actions">
        <button className="header-cta" onClick={() => go('contact')}>
          Let's talk <Icon type="external" size={13} />
        </button>
        <button className="menu" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu}>
          <span className="menu-icon"><i /><i /></span>
          <span>{menu ? 'Close' : 'Menu'}</span>
        </button>
      </div>
    </header>
  )
}
