import { useEffect, useRef } from 'react'

// Moves the custom cursor and enlarges it over anything clickable.
export function useCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    let frame = 0
    let x = -100
    let y = -100

    const onMouseMove = (event) => {
      x = event.clientX
      y = event.clientY
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
        }
        frame = 0
      })
    }

    const onMouseOver = (event) => {
      cursorRef.current?.classList.toggle('hot', Boolean(event.target.closest?.('a, button')))
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseover', onMouseOver, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return cursorRef
}
