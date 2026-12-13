import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Project } from '@/data'
import { Cover } from './Cover'

// An orbit of project covers on a tilted ellipse. It spins open when scrolled into view,
// and pulls focus (sharp, big, in front) onto whichever cover you point at.
// Click the focused cover to open that project's page.
const TILT = (30 * Math.PI) / 180

export function SpinShutter({ projects }: { projects: Project[] }) {
  const n = projects.length
  const nav = useNavigate()
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box, { once: true, amount: 0.4 })
  const [w, setW] = useState(900)
  const [focus, setFocus] = useState(0)
  const [hover, setHover] = useState(false)
  const target = useRef({ theta: Math.PI / 2, open: 0 })
  const cur = useRef({ theta: Math.PI / 2 - 0.9, open: 0 })
  const [, tick] = useState(0)
  const dwell = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  // touch: swipe left/right to spin, tap a side cover to focus it, tap the focused one to open
  const swipe = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const swipedAt = useRef(0)
  const step = (d: number) => setFocus((f) => (f + d + n) % n)
  // pointing only pulls focus after resting on a cover for a moment, so sweeping the mouse doesn't spin it
  const pointAt = (i: number, e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(dwell.current)
    dwell.current = setTimeout(() => setFocus(i), 350)
  }

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // shortest rotation that brings `focus` to the front (angle PI/2 = bottom of ellipse)
  useEffect(() => {
    const want = Math.PI / 2 - (2 * Math.PI * focus) / n
    let d = want - target.current.theta
    d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI
    target.current.theta += d
  }, [focus, n])

  useEffect(() => {
    if (inView) target.current.open = 1
  }, [inView])

  // auto-advance while nobody is pointing
  useEffect(() => {
    if (hover || !inView) return
    const id = setInterval(() => setFocus((f) => (f + 1) % n), 6500)
    return () => clearInterval(id)
  }, [hover, inView, n])

  // ease current values toward targets every frame
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const loop = () => {
      const c = cur.current, t = target.current
      const k = reduce ? 1 : 0.025
      const dt = t.theta - c.theta, dop = t.open - c.open
      if (Math.abs(dt) > 1e-4 || Math.abs(dop) > 1e-4) {
        c.theta += dt * k
        c.open += dop * (reduce ? 1 : 0.02)
        tick((x) => x + 1)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const size = Math.max(130, Math.min(210, w * 0.2))
  const Rx = Math.min(w * 0.34, 380)
  const Ry = Rx * 0.2
  const H = 2 * (Rx * Math.sin(TILT) + size * 0.62) + 40
  const { theta, open } = cur.current
  const p = projects[focus]

  return (
    <div
      className="mx-auto max-w-[1200px] px-[max(5vw,20px)] outline-none"
      tabIndex={0}
      aria-label="Projects, use arrow keys and Enter"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') setFocus((f) => (f + 1) % n)
        if (e.key === 'ArrowLeft') setFocus((f) => (f - 1 + n) % n)
        if (e.key === 'Enter') nav(`/projects/${p.slug}`)
      }}
    >
      <div
        ref={box}
        className="relative mx-auto touch-pan-y select-none"
        style={{ height: H }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(false)}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse') return
          swipe.current = { x: e.clientX, y: e.clientY, moved: false }
          setHover(true)
        }}
        onPointerMove={(e) => {
          const s = swipe.current
          if (!s || s.moved) return
          const dx = e.clientX - s.x
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) {
            s.moved = true
            swipedAt.current = Date.now()
            step(dx < 0 ? 1 : -1)
          }
        }}
        onPointerUp={() => {
          setTimeout(() => { swipe.current = null }, 0)
          setTimeout(() => setHover(false), 4000)
        }}
        onPointerCancel={() => { swipe.current = null; setHover(false) }}
      >
        {projects.map((proj, i) => {
          const a = theta + (2 * Math.PI * i) / n
          const x0 = Math.cos(a) * Rx * open
          const y0 = Math.sin(a) * Ry * open
          // closed shutter: a tight diagonal fan
          const fanX = (i - focus) * size * 0.12 * (1 - open)
          const fanY = (i - focus) * size * 0.05 * (1 - open)
          const X = x0 * Math.cos(TILT) - y0 * Math.sin(TILT) + fanX
          const Y = x0 * Math.sin(TILT) + y0 * Math.cos(TILT) + fanY
          const d = (Math.sin(a) + 1) / 2 // 1 = front
          const isFocus = i === focus
          return (
            <button
              key={proj.slug}
              aria-label={isFocus ? `Open ${proj.title}` : `Focus ${proj.title}`}
              onPointerEnter={(e) => pointAt(i, e)}
              onPointerLeave={() => clearTimeout(dwell.current)}
              // keyboard focus only: a tap also focuses the button, and that must not count as 'already in front'
              onFocus={(e) => e.currentTarget.matches(':focus-visible') && setFocus(i)}
              onClick={() => {
                if (Date.now() - swipedAt.current < 500) return
                if (isFocus) nav(`/projects/${proj.slug}`)
                else setFocus(i)
              }}
              className="absolute left-1/2 top-1/2 touch-pan-y overflow-hidden rounded-[14px] [will-change:transform,filter] shadow-[0_24px_50px_-18px_rgba(0,0,0,.9)] ring-1 ring-white/10"
              style={{
                width: size,
                height: size,
                transform: `translate(-50%,-50%) translate(${X}px,${Y}px) scale(${0.55 + 0.45 * d})`,
                filter: `blur(${(1 - d) * 5 * open}px)`,
                opacity: 0.45 + 0.55 * d,
                zIndex: Math.round(d * 100),
              }}
            >
              <Cover p={proj} label={false} />
            </button>
          )
        })}
      </div>
      <div className="mt-4 text-center">
        <div className="text-[clamp(20px,2.4vw,26px)] font-semibold">{p.title}</div>
        <div className="text-[15px] text-mute">{p.tagline}</div>
        <div className="mt-4 flex items-center justify-center gap-3">
        <button onClick={() => step(-1)} aria-label="Previous project" className="grid size-11 place-items-center rounded-full border border-line text-mute hover:border-accent hover:text-accent">
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => nav(`/projects/${p.slug}`)}
          className="inline-flex h-11 items-center rounded-full border border-line px-5 text-[15px] transition hover:border-accent hover:text-accent"
        >
          Open project
        </button>
        <button onClick={() => step(1)} aria-label="Next project" className="grid size-11 place-items-center rounded-full border border-line text-mute hover:border-accent hover:text-accent">
          <ChevronRight size={20} />
        </button>
        </div>
      </div>
    </div>
  )
}
