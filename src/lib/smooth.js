import Lenis from 'lenis'

let instance = null

export function initSmooth() {
  if (instance) return instance
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  instance = new Lenis({ lerp: reduce ? 1 : 0.085, wheelMultiplier: 0.95, smoothWheel: !reduce })
  const raf = (t) => {
    instance.raf(t)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)
  return instance
}

export const getSmooth = () => instance
export const scrollVelocity = () => (instance ? instance.velocity : 0)
export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
