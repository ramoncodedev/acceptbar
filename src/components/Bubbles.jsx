import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReduced } from '../lib/smooth'

const vert = /* glsl */ `
attribute vec3 aSeed;
uniform float uTime;
uniform float uAspect;
uniform float uPx;
uniform vec2 uMouse;
varying float vA;
void main(){
  float y = fract(position.y * 0.5 + 0.5 + uTime * aSeed.x * 0.045 + aSeed.z) * 2.0 - 1.0;
  float x = position.x + sin(uTime * 0.55 * aSeed.x + aSeed.z * 6.2831) * 0.035;
  vec2 p = vec2(x * uAspect, y);
  vec2 m = uMouse * vec2(uAspect, 1.0);
  vec2 d = p - m;
  float dist = length(d);
  p += normalize(d + 1e-4) * smoothstep(0.38, 0.0, dist) * 0.16;
  gl_Position = vec4(p.x / uAspect, p.y, 0.0, 1.0);
  gl_PointSize = aSeed.y * uPx;
  vA = smoothstep(-1.0, -0.75, y) * smoothstep(1.0, 0.7, y);
}
`
const frag = /* glsl */ `
precision mediump float;
varying float vA;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if(d > 0.5) discard;
  float rim = smoothstep(0.3, 0.47, d) * smoothstep(0.5, 0.45, d);
  float core = smoothstep(0.5, 0.0, d) * 0.1;
  float shine = smoothstep(0.14, 0.0, length(c - vec2(-0.17, 0.17))) * 0.7;
  float a = (rim * 0.8 + core + shine) * vA;
  gl_FragColor = vec4(vec3(1.0, 0.8, 0.42) * a, a);
}
`

// Bolhas de champanhe subindo; fogem do mouse.
export default function Bubbles({ count = 120 }) {
  const ref = useRef(null)

  useEffect(() => {
    const host = ref.current
    const parent = host.parentElement
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
    } catch (e) {
      return
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const pos = new Float32Array(count * 3)
    const seed = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = Math.random() * 2 - 1
      pos[i * 3 + 1] = Math.random() * 2 - 1
      seed[i * 3] = 0.5 + Math.random() * 1.3
      seed[i * 3 + 1] = 0.35 + Math.pow(Math.random(), 2.2) * 1.5
      seed[i * 3 + 2] = Math.random()
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3))
    const uniforms = { uTime: { value: 0 }, uAspect: { value: 1 }, uPx: { value: 24 * dpr }, uMouse: { value: new THREE.Vector2(9, 9) } }
    const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthTest: false, blending: THREE.AdditiveBlending })
    const pts = new THREE.Points(geo, mat)
    pts.frustumCulled = false
    const scene = new THREE.Scene()
    scene.add(pts)
    const cam = new THREE.Camera()

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      renderer.setSize(w, h, false)
      uniforms.uAspect.value = w / h
      uniforms.uPx.value = Math.max(16, Math.min(34, w / 48)) * dpr
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const target = new THREE.Vector2(9, 9)
    const onMove = (e) => {
      const r = parent.getBoundingClientRect()
      target.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1))
    }
    const onLeave = () => target.set(9, 9)
    parent.addEventListener('pointermove', onMove)
    parent.addEventListener('pointerleave', onLeave)

    const reduce = prefersReduced()
    let visible = false
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(parent)

    const t0 = performance.now()
    let raf
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      uniforms.uTime.value = reduce ? 0 : (performance.now() - t0) / 1000
      uniforms.uMouse.value.lerp(target, 0.12)
      renderer.render(scene, cam)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      parent.removeEventListener('pointermove', onMove)
      parent.removeEventListener('pointerleave', onLeave)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [count])

  return <div className="bubbles" ref={ref} aria-hidden="true" />
}
