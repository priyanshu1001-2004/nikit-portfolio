import { useEffect, useRef, useState } from 'react'
import '../styles/ScrollReveal.css'

function ScrollReveal({ children, className = '', delay = 0 }) {
  const elementRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () =>
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const element = elementRef.current

    if (isVisible || !element) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <div
      className={`scroll-reveal ${className}`.trim()}
      data-visible={isVisible}
      data-delay={delay}
      ref={elementRef}
    >
      {children}
    </div>
  )
}

export default ScrollReveal
