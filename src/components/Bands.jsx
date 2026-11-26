import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import { services } from '../content'
import { scrollVelocity } from '../lib/smooth'

const Citrus = () => (
  <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
    <circle cx="20" cy="20" r="17" />
    {[0, 45, 90, 135].map((a) => (
      <line key={a} x1="20" y1="5" x2="20" y2="35" transform={`rotate(${a} 20 20)`} />
    ))}
  </svg>
)

function Band({ items, speed, dir, cls }) {
  const x = useMotionValue(0)
  const group = useRef(null)
  const pos = useRef(0)

  useAnimationFrame((t, delta) => {
    const w = group.current?.offsetWidth
    if (!w) return
    const v = Math.min(Math.abs(scrollVelocity()), 60)
    pos.current += dir * (speed + v * 14) * (delta / 1000)
    if (pos.current <= -w) pos.current += w
    if (pos.current > 0) pos.current -= w
    x.set(pos.current)
  })

  const group3 = [0, 1, 2].map((g) => (
    <div key={g} ref={g === 0 ? group : null} style={{ display: 'inline-flex' }}>
      {items.map((it, i) => (
        <span key={i} className={`band-item ${i % 2 ? 'o' : ''}`}>
          {it}
          <Citrus />
        </span>
      ))}
    </div>
  ))

  return (
    <div className={`band ${cls}`}>
      <motion.div className="band-track" style={{ x }}>{group3}</motion.div>
    </div>
  )
}

export default function Bands() {
  return (
    <div className="bands" aria-hidden="true">
      <Band cls="a" dir={-1} speed={50} items={services.map((s) => s.t)} />
    </div>
  )
}
