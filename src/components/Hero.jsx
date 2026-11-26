import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { motion, useScroll, useTransform, animate } from 'framer-motion'
import { WHATSAPP_URL } from '../content'
import { goTo } from './Nav'
import { prefersReduced } from '../lib/smooth'

const MAX_DROPS = 12

const vert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

// O vídeo vira textura e a água reage ao mouse: cada movimento solta uma gota que vira onda.
const frag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uVid;
uniform float uTime;
uniform float uStrength;
uniform vec3 uDrops[${MAX_DROPS}];

vec2 cover(vec2 uv){
  float ra = uRes.x / uRes.y;
  float va = uVid.x / uVid.y;
  vec2 s = ra > va ? vec2(1.0, va / ra) : vec2(ra / va, 1.0);
  return (uv - 0.5) * s + 0.5;
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main(){
  vec2 uv = vUv;
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 disp = vec2(0.0);
  for(int i = 0; i < ${MAX_DROPS}; i++){
    vec3 d = uDrops[i];
    float t = uTime - d.z;
    if(d.z < 0.0 || t < 0.0 || t > 3.6) continue;
    vec2 diff = (uv - d.xy) * asp;
    float r = length(diff);
    float front = t * 0.36;
    float w = sin((r - front) * 40.0) * exp(-abs(r - front) * 13.0) * exp(-t * 1.05);
    disp += normalize(diff + 1e-4) * w * 0.024;
  }
  disp *= uStrength;
  disp += vec2(sin(uv.y * 9.0 + uTime * 0.6), cos(uv.x * 7.0 + uTime * 0.5)) * 0.0013 * uStrength;

  float ca = 0.0032 + length(disp) * 0.4;
  float r = texture2D(uTex, cover(uv + disp + vec2(ca, 0.0))).r;
  float g = texture2D(uTex, cover(uv + disp)).g;
  float b = texture2D(uTex, cover(uv + disp - vec2(ca, 0.0))).b;
  vec3 col = vec3(r, g, b);

  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col * vec3(0.93, 1.0, 0.97), col * vec3(1.07, 1.0, 0.9), smoothstep(0.25, 0.9, l));
  col *= 1.0 - 0.24 * smoothstep(0.45, 1.1, length((uv - 0.5) * vec2(1.1, 1.0)));
  col += (hash(uv * uRes + uTime) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}
`

function Line({ children, delay = 0, ready, className = '' }) {
  return (
    <span className={`mask ${className}`}>
      <motion.span initial={{ y: '112%' }} animate={ready ? { y: 0 } : {}} transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay }}>
        {children}
      </motion.span>
    </span>
  )
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13L13 3M5 3h8v8" /></svg>
)

export default function Hero({ ready, onVideoReady }) {
  const sec = useRef(null)
  const host = useRef(null)
  const vid = useRef(null)
  const [sound, setSound] = useState(false)

  const { scrollYProgress } = useScroll({ target: sec, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const cy = useTransform(scrollYProgress, [0, 1], [0, -140])
  const co = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  useEffect(() => {
    const video = vid.current
    const el = host.current
    const section = sec.current
    const markReady = () => onVideoReady?.()
    if (video.readyState >= 3) markReady()
    else video.addEventListener('canplay', markReady, { once: true })
    video.play().catch(() => {})

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' })
    } catch (e) {
      return () => video.removeEventListener('canplay', markReady)
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6))
    el.appendChild(renderer.domElement)

    const reduce = prefersReduced()
    const tex = new THREE.VideoTexture(video)
    tex.colorSpace = THREE.NoColorSpace
    tex.minFilter = THREE.LinearFilter
    tex.magFilter = THREE.LinearFilter
    tex.generateMipmaps = false

    const drops = Array.from({ length: MAX_DROPS }, () => new THREE.Vector3(0, 0, -1))
    const uniforms = {
      uTex: { value: tex },
      uRes: { value: new THREE.Vector2(1, 1) },
      uVid: { value: new THREE.Vector2(1276, 718) },
      uTime: { value: 0 },
      uStrength: { value: reduce ? 0 : 1 },
      uDrops: { value: drops },
    }
    const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false })
    const scene = new THREE.Scene()
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat))
    const cam = new THREE.Camera()

    const onMeta = () => uniforms.uVid.value.set(video.videoWidth || 1276, video.videoHeight || 718)
    video.addEventListener('loadedmetadata', onMeta)
    onMeta()

    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      renderer.setSize(w, h, false)
      uniforms.uRes.value.set(w, h)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    let di = 0
    let last = { x: -1, y: -1 }
    const t0 = performance.now()
    const now = () => (performance.now() - t0) / 1000
    const drop = (x, y) => {
      drops[di].set(x, y, now())
      di = (di + 1) % MAX_DROPS
    }
    const onMove = (e) => {
      const r = section.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = 1 - (e.clientY - r.top) / r.height
      if (y < 0 || y > 1) return
      if (Math.hypot((x - last.x) * (r.width / r.height), y - last.y) > 0.07) {
        drop(x, y)
        last = { x, y }
      }
    }
    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerdown', onMove)

    let ambient = 0
    let visible = true
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting }, { threshold: 0 })
    io.observe(section)

    let raf
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      const t = now()
      uniforms.uTime.value = t
      if (!reduce && t > ambient) {
        drop(0.15 + Math.random() * 0.7, 0.2 + Math.random() * 0.6)
        ambient = t + 2.6 + Math.random() * 2
      }
      renderer.render(scene, cam)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerdown', onMove)
      video.removeEventListener('loadedmetadata', onMeta)
      video.removeEventListener('canplay', markReady)
      tex.dispose()
      mat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onVideoReady])

  const toggleSound = () => {
    const v = vid.current
    const next = !sound
    v.muted = !next
    v.volume = 0.7
    if (next) v.play().catch(() => {})
    setSound(next)
  }

  return (
    <section className="hero" id="inicio" ref={sec}>
      <motion.div className="hero-media" style={{ scale, y: mediaY }} ref={host}>
        <video ref={vid} className="hero-video" src="/video/hero.mp4" poster="/img/hero-poster.jpg" muted loop playsInline autoPlay preload="auto" />
      </motion.div>
      <div className="hero-shade" />

      <motion.div className="hero-content" style={{ y: cy, opacity: co }}>
        <motion.span className="eyebrow hero-eyebrow" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.9, duration: 1 }}>
          Bar de drinks regionais · Bahia
        </motion.span>

        <h1 className="hero-title">
          <Line className="thin" ready={ready}>Mais que uma</Line>
          <Line ready={ready} delay={0.1}>experiência de <span className="amber">bar</span></Line>
        </h1>

        <div className="hero-row">
          <div className="hero-sub">
            <motion.h2 initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
              Aqui nós sonhamos{' '}
              <b>
                juntos!
                <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
                  <motion.path d="M1 8 C 22 2, 48 12, 99 4" fill="none" stroke="#d4af6a" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={ready ? { pathLength: 1 } : {}} transition={{ delay: 1.5, duration: 0.9, ease: 'easeOut' }} />
                </svg>
              </b>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.85, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
              Atendimento de alto padrão, sem filas, do início ao fim da festa.
            </motion.p>
            <motion.div className="hero-btns" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
              <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Fale conosco <Arrow /></a>
              <a className="btn btn-ghost" href="#portfolio" onClick={(e) => { e.preventDefault(); goTo('#portfolio') }}>Ver portfólio</a>
            </motion.div>
          </div>

          <div className="hero-side">
            <button className="sound" onClick={toggleSound} aria-label={sound ? 'Desligar som do vídeo' : 'Ligar som do vídeo'} aria-pressed={sound}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 9v6h4l5 4V5L8 9H4z" />
                {sound ? <><path d="M16.5 8.5a5 5 0 0 1 0 7" /><path d="M19 6a8.5 8.5 0 0 1 0 12" /></> : <path d="M17 9l5 6M22 9l-5 6" />}
              </svg>
              <span className="sound-label">{sound ? 'Clique para silenciar' : 'Clique aqui para ouvir o som'}</span>
            </button>
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
                <text><textPath href="#circ">role para descobrir • accept bar •</textPath></text>
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
