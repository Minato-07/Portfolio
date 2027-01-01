import React from 'react'
import Icon from '../ui/Icon'
import { navigation } from '../../data/navigation'

export default function MobileNav({ menu, go }) {
  return (
    <div className={`mobile-nav ${menu ? 'open' : ''}`} inert={!menu}>
      <nav className="mobile-nav-inner" aria-label="Mobile navigation">
        {navigation.map(({ id, label }, i) => (
          <button key={id} onClick={() => go(id)}>
            <span>0{i + 1}</span>
            <strong>{label}</strong>
            <Icon type="arrow" size={18} />
          </button>
        ))}
      </nav>
    </div>
  )
}
