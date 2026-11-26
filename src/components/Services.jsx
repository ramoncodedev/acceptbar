import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion'
import { services } from '../content'
import { goTo } from './Nav'

export default function Services() {
  const [active, setActive] = useState(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 220, damping: 26, mass: 0.6 })
  const vx = useVelocity(sx)
  const rot = useSpring(useTransform(vx, [-1800, 1800], [-14, 14]), { stiffness: 200, damping: 20 })

  const move = (e) => {
    mx.set(e.clientX + 36)
    my.set(e.clientY - 150)
  }

  return (
    <section className="services" id="portfolio">
      <div className="wrap">
        <div className="services-head">
          <h2>
            <span>Nosso</span>
            portfólio
          </h2>
          <p>Conheça alguns dos serviços Accept Bar.</p>
        </div>

        <ul className={`svc-list ${active !== null ? 'has-hover' : ''}`} onMouseMove={move} onMouseLeave={() => setActive(null)}>
          {services.map((s, i) => (
            <motion.li key={s.t} className={`svc ${active === i ? 'on' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => goTo('#contato')} data-cursor="Orçar" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
              <span className="i">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <div className="svc-img"><img src={s.img} alt={s.t} loading="lazy" /></div>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div className="preview" style={{ x: sx, y: sy, rotate: rot }} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            {services.map((s, i) => (
              <img key={s.t} src={s.img} alt="" className={active === i ? 'on' : ''} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
