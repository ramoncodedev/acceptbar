import { useEffect } from 'react'
import { initSmooth } from './lib/smooth'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Bands from './components/Bands.jsx'
import Signature from './components/Signature.jsx'
import Numbers from './components/Numbers.jsx'
import About from './components/About.jsx'
import Senses from './components/Senses.jsx'
import Services from './components/Services.jsx'
import Tower from './components/Tower.jsx'
import Gallery from './components/Gallery.jsx'
import Team from './components/Team.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

initSmooth()
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

export default function App() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero ready />
        <Numbers />
      <Bands />
        <Signature />
        
        <About />
        <Senses />
        <Services />
        <Tower />
        <Gallery />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
