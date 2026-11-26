import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { senses } from '../content'

export default function Senses() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  const [vh, setVh] = useState(800)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useEffect(() => {
    const m = () => {
      setVh(window.innerHeight)
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    m()
    window.addEventListener('resize', m)
    const t = setTimeout(m, 500)
    return () => { window.removeEventListener('resize', m); clearTimeout(t) }
  }, [])

  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const imgX = useTransform(scrollYProgress, [0, 1], ['7%', '-7%'])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="senses" id="experiencia" ref={ref} style={{ height: dist + vh * 1.15 }}>
      <div className="senses-sticky">
        <motion.div className="senses-track" style={{ x }} ref={track}>
          <div className="senses-intro">
            <span className="eyebrow">Experiência Accept Bar</span>
            <h2>
              <em>Cinco</em>
              sentidos<br />
              <em>um só</em>
              brinde.
            </h2>
            <p>Uma marca essencialmente baiana, que usa os cinco sentidos no serviço de coquetelaria.</p>
          </div>
          {senses.map((s) => (
            <article className="sense" key={s.t} data-cursor="Sentir">
              <motion.img src={s.img} alt="" loading="lazy" style={{ x: imgX }} />
              <span className="sense-n">{s.n} / 05</span>
              <div className="sense-b">
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </article>
          ))}
        </motion.div>
        <div className="senses-bar"><motion.i style={{ scaleX: bar }} /></div>
      </div>
    </section>
  )
}
