import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const dx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 })
  const dy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 })
  const rx = useSpring(x, { stiffness: 170, damping: 20, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 170, damping: 20, mass: 0.5 })
  const [label, setLabel] = useState('')
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target
      if (!(t instanceof Element)) return
      const c = t.closest('[data-cursor]')
      setLabel(c ? c.getAttribute('data-cursor') : '')
      setHover(!!t.closest('a,button,input,textarea,[role=button]'))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <>
      <motion.div className="cursor" style={{ x: rx, y: ry }} aria-hidden="true">
        <motion.div className="cursor-ring" animate={{ scale: label ? 2.3 : hover ? 1.5 : 1 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}>
          {label && <span style={{ fontSize: 8 }}>{label}</span>}
        </motion.div>
      </motion.div>
      <motion.div className="cursor" style={{ x: dx, y: dy }} aria-hidden="true">
        <div className="cursor-dot" />
      </motion.div>
    </>
  )
}
