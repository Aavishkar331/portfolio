import { useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Github } from './BrandIcons'
import type { Project } from '@/data'
import { Cover } from './Cover'
import { TerminalReplay } from './TerminalReplay'

// Frames nested one inside the next. Scrolling zooms the camera into the next frame.
// Each child frame is the same frame scaled by K and placed at (C, C) of its parent,
// so every zoom step shares one fixed point F = C / (1 - K): zoom = K^-depth about F.
const K = 0.56
const C = 0.4
const F = (C / (1 - K)) * 100

type FrameDef = { label: string; body: ReactNode }

export function ScrollPortal({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [play, setPlay] = useState(false)

  const frames: FrameDef[] = [
    {
      label: 'Project',
      body: (
        <>
          <div className="font-mono text-[15px] text-accent">{String(index + 1).padStart(2, '0')} / {p.year}</div>
          <h2 className="mt-2 text-[clamp(40px,7vw,92px)] font-semibold leading-[0.95] tracking-tight">{p.title}</h2>
          <p className="mt-3 max-w-[40ch] text-[clamp(20px,2.6vw,30px)] text-mute">{p.tagline}</p>
        </>
      ),
    },
    { label: 'Problem', body: <Big>{p.problem}</Big> },
    {
      label: 'Built',
      body: (
        <ul className="space-y-3 text-[clamp(18px,2.3vw,30px)] leading-[1.3]">
          {p.built.map((b) => (
            <li key={b} className="flex gap-3"><span className="mt-[0.6em] size-1.5 flex-none rounded-full bg-accent" />{b}</li>
          ))}
        </ul>
      ),
    },
    { label: 'Hard part', body: <Big>{p.hard}</Big> },
    {
      label: 'Run it',
      body: (
        <div className={`grid h-full gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] ${p.demo ? '' : 'items-start'}`}>
          <TerminalReplay lines={p.terminal} title={`~/${p.slug} — zsh`} play={play} video={p.demo} big />
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s) => <span key={s} className="rounded-full border border-line px-4 py-1.5 text-[15px] text-mute">{s}</span>)}
            </div>
            <div className="flex flex-wrap gap-3">
              {p.links.live && <LiveBtn href={p.links.live} />}
              {p.links.code && <CodeBtn href={p.links.code} />}
            </div>
          </div>
        </div>
      ),
    },
  ]
  const N = frames.length

  // section is (N + 1) screens tall; each step: hold, then zoom (eased); the last screen holds on Run it
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const depth = useTransform(scrollYProgress, (q) => {
    const s = Math.min(q * N, N - 1)
    const i = Math.floor(s)
    const t = s - i
    const u = t < 0.3 ? 0 : t > 0.85 ? 1 : (t - 0.3) / 0.55
    return Math.min(N - 1, i + u * u * (3 - 2 * u))
  })
  const scale = useTransform(depth, (d) => Math.pow(K, -d))
  // perf: only the frame on screen and the next two inside it get painted; the rest are empty shells
  const [level, setLevel] = useState(0)
  useMotionValueEvent(depth, 'change', (d) => {
    if (d > N - 1.25) setPlay(true)
    const l = Math.floor(d + 0.02)
    setLevel((old) => (old === l ? old : l))
  })

  const frame = (i: number): ReactNode => {
    const last = i === N - 1
    const live = i >= level && i <= level + 2
    return (
      <div className={`absolute inset-0 rounded-[28px] ${live ? 'border border-white/10 bg-[#121211]' : ''}`}>
        {live && (<>
        <div className={`absolute left-[4%] right-[4%] top-[5%] overflow-hidden ${last ? 'bottom-[16%]' : 'h-[32%]'}`}>
          {frames[i].body}
        </div>
        {i === 0 && (
          <div className="absolute left-[4%] top-[42%] aspect-square w-[min(28%,34vh)] overflow-hidden rounded-[10px] ring-1 ring-white/10">
            <Cover p={p} label={false} />
          </div>
        )}
        <div className="absolute bottom-[4%] left-[4%] text-[clamp(26px,4vw,52px)] font-medium leading-none text-ink/60">{frames[i].label}</div>
        </>)}
        {!last && i <= level + 1 && (
          <div className="absolute h-full w-full" style={{ left: `${C * 100}%`, top: `${C * 100}%`, transform: `scale(${K})`, transformOrigin: '0 0' }}>
            {frame(i + 1)}
          </div>
        )}
      </div>
    )
  }

  return (
    <section id={p.slug} ref={ref} className="relative" style={{ height: `${(N + 1) * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden px-[3vw] pb-[3vh] pt-[calc(64px+2vh)]">
        <div className="relative h-full w-full">
          <motion.div className="absolute inset-0" style={{ scale, originX: F / 100, originY: F / 100 }}>
            {frame(0)}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Big({ children }: { children: ReactNode }) {
  return <p className="max-w-[32ch] text-[clamp(22px,3.3vw,44px)] font-medium leading-[1.25]">{children}</p>
}

// Live: solid accent pill, a pulsing "on air" dot, a light sweep and a sliding arrow on hover.
function LiveBtn({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-accent pl-5 pr-6 text-[17px] font-semibold text-black shadow-[0_10px_30px_-10px_var(--accent)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
    >
      <span className="relative flex size-2.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-black/60" />
        <span className="relative size-2.5 rounded-full bg-black" />
      </span>
      Live demo
      <ArrowUpRight size={20} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/40 blur-sm transition-transform duration-700 group-hover:translate-x-[400%]" />
    </a>
  )
}

// Code: dark pill with an accent ring that lights up, the GitHub mark turns, arrow slides in.
function CodeBtn({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group relative inline-flex h-14 items-center gap-3 rounded-full border border-line bg-surface pl-5 pr-6 text-[17px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_0_0_4px_rgba(255,90,31,.15)]"
    >
      <span className="transition-transform duration-300 group-hover:rotate-[360deg]"><Github size={20} /></span>
      View code
      <span className="max-w-0 overflow-hidden text-accent opacity-0 transition-all duration-200 group-hover:max-w-6 group-hover:opacity-100">
        <ArrowUpRight size={20} />
      </span>
    </a>
  )
}
