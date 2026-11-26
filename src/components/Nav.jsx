import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, WHATSAPP_URL } from '../content'
import { getSmooth } from '../lib/smooth'

export function goTo(href) {
  const l = getSmooth()
  if (l) l.scrollTo(href, { duration: 1.7, easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)) })
  else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Nav() {
  const [hide, setHide] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const l = getSmooth()
    if (!l) return
    const fn = ({ scroll, direction }) => setHide(direction === 1 && scroll > 200)
    l.on('scroll', fn)
    return () => l.off('scroll', fn)
  }, [])

  const click = (e, href) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => goTo(href), open ? 350 : 0)
  }

  return (
    <>
      <header className={`nav ${hide && !open ? 'hide' : ''}`}>
        <a href="#inicio" className="nav-logo" onClick={(e) => click(e, '#inicio')} aria-label="Accept Bar, início">
          <img src="/img/logo-crop.png" alt="Accept Bar" />
        </a>
        <nav className="nav-links" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => click(e, n.href)}>{n.label}</a>
          ))}
        </nav>
        <a className="nav-cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Fale conosco</a>
        <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <i /><i />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="menu" initial={{ clipPath: 'circle(0% at 92% 6%)' }} animate={{ clipPath: 'circle(150% at 92% 6%)' }} exit={{ clipPath: 'circle(0% at 92% 6%)' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
            {nav.map((n, i) => (
              <motion.a key={n.href} href={n.href} onClick={(e) => click(e, n.href)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                {n.label}
              </motion.a>
            ))}
            <small>Drinks regionais com excelência</small>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
