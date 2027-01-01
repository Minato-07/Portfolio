import React from 'react'

export default function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} Musfiq Hasan</span>
      <span>Designed & built with intent</span>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
    </footer>
  )
}
