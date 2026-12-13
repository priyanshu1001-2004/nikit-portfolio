// Pointer position goes into CSS variables, so React never re-renders.
export function tilt(event) {
  if (event.pointerType === 'touch') return
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
  event.currentTarget.style.setProperty('--y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3))
}

export function settle(event) {
  event.currentTarget.style.removeProperty('--x')
  event.currentTarget.style.removeProperty('--y')
}