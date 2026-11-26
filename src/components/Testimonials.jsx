import { motion } from 'framer-motion'
import { testimonials } from '../content'

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.1L12 17.6 5.7 21.3l1.7-7.1L2 9.5l7.1-.6z" /></svg>
)

export default function Testimonials() {
  return (
    <section className="testi" id="feedback">
      <div className="wrap">
        <div className="testi-head">
          <span className="eyebrow">Feedback</span>
          <h2><span>Quem sonhou</span>com a gente</h2>
        </div>
        <div className="stack">
          {testimonials.map((t, i) => (
            <article key={t.who} className={`tcard ${i % 2 ? 'light' : 'dark'}`} style={{ '--i': i }}>
              <span className="q" aria-hidden="true">“</span>
              <div className="stars" aria-label="Cinco estrelas">
                {[0, 1, 2, 3, 4].map((k) => (
                  <motion.span key={k} initial={{ scale: 0, rotate: -40 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true, margin: '-20%' }} transition={{ delay: 0.15 + k * 0.09, type: 'spring', stiffness: 260, damping: 14 }}>
                    <Star />
                  </motion.span>
                ))}
              </div>
              <blockquote>{t.text}</blockquote>
              <footer><strong>{t.who}</strong><span>{t.ctx}</span></footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
