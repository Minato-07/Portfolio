import React, { useEffect, useState } from 'react'
import Header from './Header'
import MobileNav from './MobileNav'
import Footer from './Footer'
import { useCursor } from '../../hooks/useCursor'

// Header, menu, footer and cursor shared by every page.
export default function Layout({ navigate, children }) {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const cursorRef = useCursor()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (sectionId) => {
    setMenu(false)
    navigate('/', sectionId)
  }

  return (
    <div className="site">
      <div ref={cursorRef} className="cursor" aria-hidden="true"><span /></div>
      <Header scrolled={scrolled} menu={menu} setMenu={setMenu} go={go} />
      <MobileNav menu={menu} go={go} />
      {children}
      <Footer />
    </div>
  )
}
