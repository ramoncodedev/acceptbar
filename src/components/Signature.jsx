import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const items = [
  { t: 'Experiências sensoriais', d: 'Ervas, frutas e especiarias da Bahia que chegam antes do primeiro gole.' },
  { t: 'Operação impecável', d: 'Do primeiro brinde à última dança, com atendimento ágil e sem improviso.' },
  { t: 'Estética refinada', d: 'Bares que viram cenário: madeira, flores e taças que enfeitam a festa.' },
  { t: 'O melhor da cultura baiana', d: 'Sabores regionais em drinks autorais e clássicos, servidos com cuidado.' },
]

function Arch({ cls, src, alt, cap }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['7%', '-7%'])
  return (
    <figure className={`sig-arch ${cls}`} ref={ref}>
      <motion.img src={src} alt={alt} style={{ y }} loading="lazy" />
      <figcaption>{cap}</figcaption>
    </figure>
  )
}

export default function Signature() {
  return (
    <section className="sig" id="assinatura" aria-label="Drinks de assinatura">
      <div className="wrap sig-grid">
        <div className="sig-copy">
          <span className="eyebrow">Drinks de assinatura</span>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            Sabores da Bahia, <em>à altura da sua festa.</em>
          </motion.h2>
          <ul className="sig-list">
            {items.map((it, i) => (
              <motion.li key={it.t} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}>
                <span className="n">0{i + 1}</span>
                <h3>{it.t}</h3>
                <p>{it.d}</p>
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="sig-visual">
          <Arch cls="a" src="/img/drink-a.webp" alt="Drink de frutas vermelhas com flores brancas em copo lapidado" cap="Frutas vermelhas · flor · gelo" />
          <Arch cls="b" src="/img/drink-b.webp" alt="Drink de laranja e maracujá com flor vermelha em copo lapidado" cap="Laranja · maracujá · flor" />
        </div>
      </div>
    </section>
  )
}
