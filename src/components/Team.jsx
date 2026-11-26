import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Team() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const { scrollYProgress: q } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const clip = useTransform(p, [0, 1], ['inset(16% 24% 16% 24% round 44px)', 'inset(0% 0% 0% 0% round 0px)'])
  const scale = useTransform(p, [0, 1], [1.3, 1])
  const y = useTransform(q, [0, 1], ['-4%', '4%'])
  return (
    <section className="team" id="time">
      <motion.div className="team-frame" ref={ref} style={{ clipPath: clip }} data-cursor="Time">
        <motion.img src="/img/equipe.webp" alt="Equipe Accept Bar servindo drinks à beira-mar" style={{ scale, y }} loading="lazy" />
        <div className="team-cap">
          <h2><span>Nosso</span>time</h2>
          <p>Selecionamos a equipe pelos valores e depois damos treinamento técnico, para que cada convidado sinta o padrão Accept Bar.</p>
        </div>
      </motion.div>
    </section>
  )
}
