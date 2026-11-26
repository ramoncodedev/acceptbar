import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { method, values } from '../content'

const TEXT =
  'Somos a Accept Bar: mais que um bar, existimos para realizar os sonhos dos nossos clientes, com confiança, alegria, operacionalidade e excelência. Nascemos para um público exigente, com atendimento operacional de alto nível e drinks com elementos regionais.'
const EM = new Set(['confiança,', 'alegria,', 'operacionalidade', 'excelência.', 'sonhos', 'Accept', 'Bar:'])

function Word({ children, progress, range, em }) {
  const opacity = useTransform(progress, range, [0.13, 1])
  return (
    <motion.span className={`w ${em ? 'em' : ''}`} style={{ opacity }}>
      {children}
    </motion.span>
  )
}

function Arch({ cls, src, progress, from, to }) {
  const y = useTransform(progress, [0, 1], [from, to])
  return (
    <div className={`arch ${cls}`}>
      <motion.img src={src} alt="" loading="lazy" style={{ y }} />
    </div>
  )
}

function Values() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <div className="values" ref={ref} aria-hidden="true">
      {values.map((v, i) => (
        <ValueRow key={v} v={v} i={i} progress={scrollYProgress} />
      ))}
    </div>
  )
}
function ValueRow({ v, i, progress }) {
  const x = useTransform(progress, [0, 1], i % 2 ? ['-38%', '0%'] : ['0%', '-38%'])
  return (
    <motion.div className="value-row" style={{ x }}>
      {[0, 1, 2, 3].map((k) => (
        <span key={k}>{v} <i>●</i> </span>
      ))}
    </motion.div>
  )
}

export default function About() {
  const textRef = useRef(null)
  const collage = useRef(null)
  const { scrollYProgress: tp } = useScroll({ target: textRef, offset: ['start 0.88', 'end 0.5'] })
  const { scrollYProgress: cp } = useScroll({ target: collage, offset: ['start end', 'end start'] })
  const words = TEXT.split(' ')

  return (
    <section className="about" id="sobre">
      <div className="wrap">
        <span className="eyebrow">Quem somos</span>
        <p className="about-text" ref={textRef} aria-label={TEXT}>
          {words.map((w, i) => (
            <Word key={i} progress={tp} range={[i / words.length, Math.min(1, (i + 3) / words.length)]} em={EM.has(w)}>{w}</Word>
          ))}
        </p>

        <div className="about-grid">
          <div className="collage" ref={collage}>
            <Arch cls="a1" src="/img/coco.webp" progress={cp} from="-9%" to="9%" />
            <Arch cls="a2" src="/img/danca.webp" progress={cp} from="9%" to="-9%" />
            <Arch cls="a3" src="/img/noivos.webp" progress={cp} from="-7%" to="7%" />
          </div>

          <div className="method">
            <h3>Um pouco sobre nós</h3>
            {method.map((m, i) => (
              <motion.div key={m.n} className="step" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}>
                <span className="n">{m.n}</span>
                <h4>{m.t}</h4>
                <p>{m.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Values />
    </section>
  )
}
