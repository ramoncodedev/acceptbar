import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { goTo } from './Nav'

export default function Tower() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const clip = useTransform(p, [0.08, 0.36], ['inset(12% 12% 12% 12% round 220px)', 'inset(0% 0% 0% 0% round 10px)'])
  const imgY = useTransform(p, [0, 1], ['-8%', '8%'])
  const imgS = useTransform(p, [0.08, 0.5], [1.2, 1.02])

  return (
    <section className="tower" id="torre" ref={ref} aria-label="Torre de espumante">
      <div className="wrap tw-grid">
        <div className="tw-copy">
          <span className="eyebrow">Torre de espumante</span>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            Mais que um brinde, <em>um espetáculo.</em>
          </motion.h2>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <p className="lead">
              A torre de espumante vai muito além do brinde: é um espetáculo visual, um ritual que reúne todos os olhares e convida cada convidado a celebrar a energia única do casal.
            </p>
            <p className="sub">Cada taça preenchida simboliza a leveza, a elegância e a alegria contagiante de uma noite inesquecível.</p>
            <a className="btn btn-primary" href="#contato" onClick={(e) => { e.preventDefault(); goTo('#contato') }}>
              Quero uma torre na minha festa
            </a>
          </motion.div>
        </div>
        <motion.figure className="tw-photo" style={{ clipPath: clip }}>
          <motion.img src="/img/torre-espumante.webp" alt="Noivos servindo espumante em uma torre de taças à noite, entre flores brancas" style={{ y: imgY, scale: imgS }} loading="lazy" />
        </motion.figure>
      </div>
    </section>
  )
}
