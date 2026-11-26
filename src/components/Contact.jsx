import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FORM_ENDPOINT, INSTAGRAM_URL, WHATSAPP_URL } from '../content'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true)
    try {
      if (FORM_ENDPOINT) {
        await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      } else {
        const text = `Olá, Accept Bar! ${data.nome ? `Sou ${data.nome}. ` : ''}${data.mensagem}\n\nE-mail para retorno: ${data.email}`
        const url = WHATSAPP_URL.includes('wa.me') ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : WHATSAPP_URL
        window.open(url, '_blank', 'noopener')
      }
      setSent(true)
    } catch (err) {
      alert('Não foi possível enviar agora. Tente pelo WhatsApp.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="contact" id="contato">
      <div className="wrap contact-grid">
        <div>
          <h2><span>Vamos</span>sonhar<br />juntos?</h2>
          <p className="contact-lead">Entre em contato conosco para saber mais sobre nossos drinks e serviços para realizar o seu sonho na Bahia.</p>
          <div className="contact-links">
            <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Fale conosco</a>
            <a className="btn btn-ghost" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@acceptbar</a>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.p key="ok" className="sent form" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              Recebemos seu recado. <b>Em breve</b> a equipe Accept Bar fala com você para começar a sonhar junto.
            </motion.p>
          ) : (
            <motion.form key="form" className="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }}>
              <div className="field">
                <input id="nome" name="nome" placeholder=" " autoComplete="name" />
                <label htmlFor="nome">Seu nome completo por favor</label>
              </div>
              <div className="field">
                <input id="email" name="email" type="email" placeholder=" " required autoComplete="email" />
                <label htmlFor="email">Seu e-mail atual aqui*</label>
              </div>
              <div className="field">
                <textarea id="mensagem" name="mensagem" rows="3" placeholder=" " required />
                <label htmlFor="mensagem">Mensagem ou dúvida por favor*</label>
              </div>
              <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Enviando…' : 'Enviar mensagem'}</button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
