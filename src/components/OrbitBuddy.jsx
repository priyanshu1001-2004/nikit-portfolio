import { useCallback, useEffect, useRef, useState } from 'react'
import { orbitBuddySections } from '../data/orbitBuddy'
import '../styles/OrbitBuddy.css'

const stateMessages = {
  curious: 'I see you.',
  happy: 'Nice to meet you.',
  exploring: "Let's explore.",
  goodbye: 'See you soon.',
}

function getInteractiveTarget(target) {
  const element = target instanceof Element ? target : target?.parentElement
  return element?.closest('a[href], button, [data-buddy-message]') ?? null
}

function getTargetMessage(target) {
  if (target.dataset.buddyMessage) return target.dataset.buddyMessage
  if (target.classList.contains('navbar-menu-button')) return 'Choose a place to explore.'
  if (target.matches('.navbar-button[aria-label^="Switch to"]')) return 'Try the other theme.'

  const href = target.getAttribute('href')
  if (href?.startsWith('#work/')) return 'Open this project to see its details.'
  if (href === '#work') return 'Let’s explore the selected work.'
  if (href === '#contact') return 'Ready when you are.'

  const label = (target.getAttribute('aria-label') || target.innerText || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 36)

  return label ? `Take a look at ${label}.` : 'Curious?'
}

function OrbitBuddy({ showMessage = true, isIntroFinished = true }) {
  const [state, setState] = useState('idle')
  const [message, setMessage] = useState('')
  const [activeSection, setActiveSection] = useState('')
  const stateRef = useRef('idle')
  const timerRef = useRef(0)
  const scrollFrameRef = useRef(0)
  const pointerFrameRef = useRef(0)
  const pointerPointRef = useRef(null)
  const activeSectionRef = useRef('')
  const hoveredTargetRef = useRef(null)
  const buddyRef = useRef(null)

  const transitionTo = useCallback((nextState, duration, nextMessage = stateMessages[nextState]) => {
    window.clearTimeout(timerRef.current)
    stateRef.current = nextState
    setState(nextState)
    setMessage(nextMessage || '')

    timerRef.current = window.setTimeout(() => {
      stateRef.current = 'idle'
      setState('idle')
      setMessage('')
    }, duration)
  }, [])

  const updateActiveSection = useCallback(() => {
    const readingLine = window.innerHeight * 0.35
    const visible = [...document.querySelectorAll('main section[id], main .project-page, footer[id]')]
      .find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= readingLine && bounds.bottom > readingLine
      })

    if (!visible) return false

    const section = visible.matches('.project-page') ? 'project' : visible.id
    const details = orbitBuddySections[section]
    if (!details || activeSectionRef.current === section) return false

    activeSectionRef.current = section
    setActiveSection(section)
    transitionTo(details.state, 1800, details.message)
    return true
  }, [transitionTo])

  useEffect(() => {
    if (!isIntroFinished) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const greetingTimer = window.setTimeout(
      () => transitionTo(
        'greeting',
        reducedMotion ? 650 : 1800,
        orbitBuddySections.hero.message,
      ),
      0,
    )

    return () => window.clearTimeout(greetingTimer)
  }, [isIntroFinished, transitionTo])

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch' || !finePointer.matches) return
      pointerPointRef.current = { x: event.clientX, y: event.clientY }
      if (pointerFrameRef.current) return

      pointerFrameRef.current = window.requestAnimationFrame(() => {
        pointerFrameRef.current = 0
        const buddy = buddyRef.current
        const point = pointerPointRef.current
        const bounds = buddy?.getBoundingClientRect()
        if (!buddy || !point || !bounds) return

        const deltaX = point.x - (bounds.left + bounds.width / 2)
        const deltaY = point.y - (bounds.top + bounds.height / 2)
        const distance = Math.hypot(deltaX, deltaY)

        if (distance < 180) {
          buddy.style.setProperty('--gaze-x', `${(deltaX / 180) * 2}px`)
          buddy.style.setProperty('--gaze-y', `${(deltaY / 180) * 2}px`)
        } else {
          buddy.style.removeProperty('--gaze-x')
          buddy.style.removeProperty('--gaze-y')
        }

        if (distance < 150 && stateRef.current === 'idle') {
          transitionTo('curious', 1100, stateMessages.curious)
        }
      })
    }

    const handleScroll = () => {
      if (scrollFrameRef.current) return

      scrollFrameRef.current = window.requestAnimationFrame(() => {
        scrollFrameRef.current = 0
        if (isIntroFinished && updateActiveSection()) return
        if (['greeting', 'happy', 'goodbye', 'exploring'].includes(stateRef.current)) return

        transitionTo('exploring', 900, stateMessages.exploring)
      })
    }

    const handleInteractiveFocus = (event) => {
      const target = getInteractiveTarget(event.target)
      if (!target || target.closest('.orbit-buddy') || hoveredTargetRef.current === target) return

      hoveredTargetRef.current = target
      transitionTo('curious', 1500, getTargetMessage(target))
    }

    const handleInteractiveLeave = (event) => {
      const from = getInteractiveTarget(event.target)
      const to = getInteractiveTarget(event.relatedTarget)
      if (from && from !== to && hoveredTargetRef.current === from) {
        hoveredTargetRef.current = null
      }
    }

    const handleDocumentClick = (event) => {
      const target = getInteractiveTarget(event.target)
      if (!target || target.closest('.orbit-buddy')) return

      transitionTo('happy', 1450, `${getTargetMessage(target)} Nice choice.`)
    }

    const handlePointerLeave = () => {
      if (finePointer.matches && !['greeting', 'happy'].includes(stateRef.current)) {
        transitionTo('goodbye', 1200, stateMessages.goodbye)
      }
      buddyRef.current?.style.removeProperty('--gaze-x')
      buddyRef.current?.style.removeProperty('--gaze-y')
    }

    const handlePointerOut = (event) => {
      if (event.relatedTarget === null) handlePointerLeave()
    }

    const handlePointerEnter = () => {
      if (stateRef.current === 'goodbye') {
        transitionTo('greeting', 1400, orbitBuddySections.hero.message)
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)
    window.addEventListener('pointerout', handlePointerOut)
    window.addEventListener('pointerenter', handlePointerEnter)
    document.addEventListener('pointerover', handleInteractiveFocus)
    document.addEventListener('pointerout', handleInteractiveLeave)
    document.addEventListener('focusin', handleInteractiveFocus)
    document.addEventListener('focusout', handleInteractiveLeave)
    document.addEventListener('click', handleDocumentClick)

    return () => {
      window.clearTimeout(timerRef.current)
      window.cancelAnimationFrame(scrollFrameRef.current)
      window.cancelAnimationFrame(pointerFrameRef.current)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('pointerenter', handlePointerEnter)
      document.removeEventListener('pointerover', handleInteractiveFocus)
      document.removeEventListener('pointerout', handleInteractiveLeave)
      document.removeEventListener('focusin', handleInteractiveFocus)
      document.removeEventListener('focusout', handleInteractiveLeave)
      document.removeEventListener('click', handleDocumentClick)
    }
  }, [isIntroFinished, transitionTo, updateActiveSection])

  useEffect(() => {
    if (!isIntroFinished) return undefined

    const root = document.querySelector('#root')
    if (!root) return undefined

    updateActiveSection()
    const contentObserver = new MutationObserver(() => {
      contentObserver.disconnect()
      contentObserver.observe(root, { childList: true })

      const currentMain = document.querySelector('main')
      if (currentMain) contentObserver.observe(currentMain, { childList: true })
      updateActiveSection()
    })
    contentObserver.observe(root, { childList: true })
    const main = document.querySelector('main')
    if (main) contentObserver.observe(main, { childList: true })

    return () => {
      contentObserver.disconnect()
    }
  }, [isIntroFinished, updateActiveSection])

  const handleClick = () => transitionTo('happy', 1500, stateMessages.happy)

  return (
    <div
      className={`orbit-buddy orbit-buddy--${state}`}
      data-state={state}
      data-section={activeSection || undefined}
      ref={buddyRef}
    >
      {showMessage && message && (
        <span className="orbit-buddy__message" aria-hidden="true">
          {message}
        </span>
      )}

      <button
        className="orbit-buddy__button"
        type="button"
        aria-label={`Orbit Buddy is ${state}. Click for a happy reaction.`}
        onClick={handleClick}
      >
        <span className="orbit-buddy__ring" aria-hidden="true" />
        <span className="orbit-buddy__planet" aria-hidden="true">
          <span className="orbit-buddy__face">
            <span className="orbit-buddy__eye" />
            <span className="orbit-buddy__eye" />
            <span className="orbit-buddy__mouth" />
          </span>
        </span>
      </button>
    </div>
  )
}

export default OrbitBuddy
