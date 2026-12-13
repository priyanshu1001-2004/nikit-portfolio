import { useEffect, useRef } from 'react'
import '../styles/HeroField.css'

const COLS = 34
const ROWS = 16

// A perspective floor of dots that rises towards the pointer. Draws only when something changes.
function HeroField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas.parentElement
    const context = canvas.getContext('2d')
    if (!context) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const aim = { x: 0.5, y: 0.5, power: 0 }
    const now = { ...aim }
    let width = 0
    let height = 0
    let frame = 0

    const draw = () => {
      context.clearRect(0, 0, width, height)
      context.fillStyle = getComputedStyle(canvas).color
      for (let row = 0; row < ROWS; row++) {
        const depth = row / (ROWS - 1)
        const scale = 0.35 + depth * depth * 0.95
        for (let col = 0; col < COLS; col++) {
          const x = width / 2 + (col / (COLS - 1) - 0.5) * width * 1.5 * scale
          const floor = height * (0.2 + depth * depth * 0.75)
          const distance = Math.hypot(x - now.x * width, floor - now.y * height)
          const pull = Math.max(0, 1 - distance / 220) ** 2 * now.power
          const wave = Math.sin(col * 0.55 + row * 0.7) * 7 * scale
          context.globalAlpha = Math.min(1, 0.12 + depth * 0.3 + pull * 0.6)
          context.beginPath()
          context.arc(x, floor + wave - pull * 56 * scale, scale * (1.2 + pull * 2), 0, Math.PI * 2)
          context.fill()
        }
      }
    }

    const tick = () => {
      let moving = false
      for (const key of ['x', 'y', 'power']) {
        now[key] += (aim[key] - now[key]) * 0.08
        if (Math.abs(aim[key] - now[key]) > 0.002) moving = true
      }
      draw()
      frame = moving ? requestAnimationFrame(tick) : 0
    }

    const wake = () => {
      frame ||= requestAnimationFrame(tick)
    }

    const move = (event) => {
      if (reduced.matches) return
      const box = canvas.getBoundingClientRect()
      aim.x = (event.clientX - box.left) / box.width
      aim.y = (event.clientY - box.top) / box.height
      aim.power = 1
      wake()
    }

    const rest = () => {
      aim.power = 0
      wake()
    }

    const release = (event) => {
      if (event.pointerType === 'touch') rest()
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    const themes = new MutationObserver(draw)
    themes.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    const events = { pointermove: move, pointerdown: move, pointerleave: rest, pointerup: release, pointercancel: rest }
    Object.entries(events).forEach(([name, handler]) => host.addEventListener(name, handler))

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      themes.disconnect()
      Object.entries(events).forEach(([name, handler]) => host.removeEventListener(name, handler))
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-field" aria-hidden="true" />
}

export default HeroField