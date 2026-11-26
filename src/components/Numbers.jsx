import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { stats } from '../content'

function Counter({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const a = animate(0, to, { duration: 2.6, ease: [0.16, 1, 0.3, 1], onUpdate: (l) => setV(Math.round(l)) })
    return () => a.stop()
  }, [inView, to])
  return <span ref={ref}>{v}</span>
}

function Stat({ s, i }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const clip = useTransform(scrollYProgress, [0.08, 0.38], ['inset(14% 14% 14% 14% round 260px)', 'inset(0% 0% 0% 0% round 28px)'])
  const imgY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  const imgS = useTransform(scrollYProgress, [0.08, 0.5], [1.25, 1.02])
  const numX = useTransform(scrollYProgress, [0, 1], [i % 2 ? 18 : -18, i % 2 ? -18 : 18])
  return (
    <div className={'stat' + (i % 2 ? ' flip' : '')} ref={ref}>
      <motion.figure className="stat-photo" style={{ clipPath: clip }}>
        <motion.img src={s.img} alt="" loading="lazy" style={{ y: imgY, scale: imgS, objectPosition: s.pos }} />
        <span className="stat-shade" />
      </motion.figure>
      <div className="stat-body">
        <motion.div className="stat-num" style={{ x: numX }}>
          <span className="pf">{s.prefix}</span>
          <Counter to={s.value} />
          {s.suffix && <span className="suf">{s.suffix}</span>}
        </motion.div>
        <motion.div className="stat-meta" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <strong>{s.label}</strong>
          <span>{s.sub}</span>
        </motion.div>
      </div>
    </div>
  )
}

export default function Numbers() {
  return (
    <section className="numbers">
      <div className="wrap">
        <span className="eyebrow">Accept Bar em números</span>
        {stats.map((s, i) => <Stat key={s.label} s={s} i={i} />)}
      </div>
    </section>
  )
}
