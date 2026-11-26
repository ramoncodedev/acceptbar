import { motion } from 'framer-motion'
import { INSTAGRAM_URL, nav } from '../content'
import { goTo } from './Nav'

const word = 'ACCEPT BAR'.split('')

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <img src="/img/logo-crop.png" alt="Accept Bar" />
          <p>Drinks regionais com excelência, operacionalidade e exclusividade.</p>
        </div>
        <div>
          <h5>Navegue</h5>
          <ul>{nav.map((n) => <li key={n.href}><a href={n.href} onClick={(e) => { e.preventDefault(); goTo(n.href) }}>{n.label}</a></li>)}</ul>
        </div>
        <div>
          <h5>Redes</h5>
          <ul><li><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram @acceptbar</a></li></ul>
        </div>
      </div>
      <div className="wordmark" aria-hidden="true">
        {word.map((c, i) => (
          <span className="mask" key={i} style={{ display: 'inline-block' }}>
            {c === ' ' ? (
              <span className="sp" style={{ display: 'inline-block' }}>&nbsp;</span>
            ) : (
              <motion.span className="ch" initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-5%' }} transition={{ duration: 1.1, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}>{c}</motion.span>
            )}
          </span>
        ))}
      </div>
      <div className="copy">
        <span>© {new Date().getFullYear()} Accept Bar. All rights reserved.</span>
        <span>Bahia, Brasil</span>
      </div>
    </footer>
  )
}
