import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { gallery } from '../content'
import { scrollVelocity, prefersReduced } from '../lib/smooth'

const vert = /* glsl */ `
uniform float uVel;
uniform float uHalfW;
uniform float uH;
varying vec2 vUv;
varying float vNx;
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float nx = wp.x / uHalfW;
  vNx = nx;
  wp.y -= nx * nx * uH * 0.075;
  wp.y += sin(uv.x * 3.14159) * uVel * 0.25;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`
const frag = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uSize;
uniform float uVel;
uniform float uHover;
varying vec2 vUv;
varying float vNx;
void main(){
  vec2 uv = (vUv - 0.5) / (1.0 + uHover * 0.07) + 0.5;
  float s = 0.0;
  float r = texture2D(uTex, uv + vec2(s, 0.0)).r;
  float g = texture2D(uTex, uv).g;
  float b = texture2D(uTex, uv - vec2(s, 0.0)).b;
  vec3 col = vec3(r, g, b);
  float focus = 1.0 - smoothstep(0.0, 1.0, abs(vNx));
  col *= mix(0.8, 1.0, focus) + uHover * 0.12;
  float rad = 22.0;
  vec2 q = abs((vUv - 0.5) * uSize) - uSize * 0.5 + rad;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
  float a = 1.0 - smoothstep(-1.0, 1.0, d);
  gl_FragColor = vec4(col, a);
}
`

export default function Gallery() {
  const sec = useRef(null)
  const host = useRef(null)
  const [noGL, setNoGL] = useState(false)

  useEffect(() => {
    const el = sec.current
    const hostEl = host.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch (e) {
      setNoGL(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setClearColor(0x000000, 0)
    hostEl.appendChild(renderer.domElement)

    let W = el.clientWidth
    let H = el.clientHeight
    const cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -1000, 1000)
    const scene = new THREE.Scene()
    const blank = new THREE.DataTexture(new Uint8Array([14, 26, 21, 255]), 1, 1)
    blank.needsUpdate = true
    const geo = new THREE.PlaneGeometry(1, 1, 28, 1)
    const loader = new THREE.TextureLoader()

    const items = gallery.map((src, i) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        uniforms: {
          uTex: { value: blank },
          uSize: { value: new THREE.Vector2(300, 400) },
          uVel: { value: 0 },
          uHover: { value: 0 },
          uHalfW: { value: W / 2 },
          uH: { value: H },
        },
      })
      const mesh = new THREE.Mesh(geo, mat)
      scene.add(mesh)
      const it = { mesh, mat, aspect: 0.75, w: 300, h: 400, base: 0, hover: 0, i }
      loader.load(src, (t) => {
        t.colorSpace = THREE.NoColorSpace
        t.anisotropy = 4
        mat.uniforms.uTex.value = t
        it.aspect = t.image.width / t.image.height
        layout()
      })
      return it
    })

    let total = 1
    function layout() {
      const gap = Math.max(26, W * 0.03)
      let x = 0
      items.forEach((it, i) => {
        const ph = H * (i % 2 ? 0.46 : 0.6)
        it.h = ph
        it.w = Math.min(ph * it.aspect, W * 0.8)
        it.mesh.scale.set(it.w, it.h, 1)
        it.mat.uniforms.uSize.value.set(it.w, it.h)
        it.base = x + it.w / 2
        it.y = (i % 2 ? -1 : 1) * H * 0.06 - H * 0.02
        x += it.w + gap
      })
      total = x
    }
    layout()

    const resize = () => {
      W = el.clientWidth
      H = el.clientHeight
      renderer.setSize(W, H, false)
      cam.left = -W / 2; cam.right = W / 2; cam.top = H / 2; cam.bottom = -H / 2
      cam.updateProjectionMatrix()
      items.forEach((it) => { it.mat.uniforms.uHalfW.value = W / 2; it.mat.uniforms.uH.value = H })
      layout()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    let target = 0
    let cur = 0
    let dragging = false
    let lastX = 0
    let visible = false
    const reduce = prefersReduced()
    const ray = new THREE.Raycaster()
    const mouse = new THREE.Vector2(9, 9)
    let hovered = null

    const down = (e) => { dragging = true; lastX = e.clientX; el.classList.add('drag'); el.setPointerCapture?.(e.pointerId) }
    const up = (e) => { dragging = false; el.classList.remove('drag'); el.releasePointerCapture?.(e.pointerId) }
    const move = (e) => {
      const r = el.getBoundingClientRect()
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1))
      if (dragging) { target += (lastX - e.clientX) * 1.5; lastX = e.clientX }
    }
    const leave = () => mouse.set(9, 9)
    const wheel = (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) target += e.deltaX }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('wheel', wheel, { passive: true })

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(el)

    let raf
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      if (!dragging && !reduce) target += 0.55
      target += scrollVelocity() * 0.9
      cur += (target - cur) * 0.085
      const vel = Math.max(-45, Math.min(45, (target - cur) * 0.1))

      ray.setFromCamera(mouse, cam)
      const hit = ray.intersectObjects(items.map((i) => i.mesh))[0]
      hovered = hit ? items.find((i) => i.mesh === hit.object) : null

      items.forEach((it) => {
        let x = (((it.base - cur) % total) + total) % total
        if (x > total / 2) x -= total
        it.mesh.position.set(x - 0, it.y, 0)
        it.mat.uniforms.uVel.value = vel
        it.hover += ((it === hovered ? 1 : 0) - it.hover) * 0.1
        it.mat.uniforms.uHover.value = it.hover
      })
      renderer.render(scene, cam)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('wheel', wheel)
      items.forEach((it) => { it.mat.uniforms.uTex.value?.dispose?.(); it.mat.dispose() })
      geo.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <section className="gallery" aria-label="Galeria de eventos">
      <div className="wrap gallery-head">
        <h2><span>Nossos</span> eventos</h2>
        <div className="gallery-hint"><i /> arraste ou role</div>
      </div>
      <div className="gallery-stage" ref={sec} data-cursor="Arraste">
        <div ref={host} style={{ position: 'absolute', inset: 0 }} />
        {noGL && (
          <div className="gallery-fallback">
            {gallery.map((g) => <img key={g} src={g} alt="" loading="lazy" />)}
          </div>
        )}
      </div>
    </section>
  )
}
