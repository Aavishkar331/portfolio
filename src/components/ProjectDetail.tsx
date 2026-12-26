import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Download } from 'lucide-react'
import { Github } from './BrandIcons'
import type { Project } from '@/data'
import { Cover } from './Cover'
import { TerminalReplay } from './TerminalReplay'

const wrap = 'mx-auto max-w-[1200px] px-[max(5vw,20px)]'

// Plain case-study page. Sections rise in once on load (staggered), no scroll-driven effects.
export function ProjectDetail({ p, index }: { p: Project; index: number }) {
  let n = 0
  const rise = () => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: 0.08 * n++, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <>
    <article id={p.slug} className={`${wrap} pb-8 pt-[calc(64px+6vh)]`}>
      <header className="grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <motion.div {...rise()}>
          <div className="font-mono text-[15px] text-accent">{String(index + 1).padStart(2, '0')} / {p.year}</div>
          <h1 className="mt-2 text-[clamp(40px,7vw,88px)] font-semibold leading-[0.95] tracking-tight">{p.title}</h1>
          <p className="mt-4 max-w-[40ch] text-[clamp(18px,2.2vw,26px)] text-mute">{p.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => <span key={s} className="rounded-full border border-line px-4 py-1.5 text-[14px] text-mute">{s}</span>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.links.live && <LiveBtn href={p.links.live} />}
            {p.downloads?.map((d) => <DownloadBtn key={d.label} {...d} />)}
            {p.links.code && <CodeBtn href={p.links.code} />}
          </div>
        </motion.div>
        <motion.div {...rise()} className="aspect-[4/3] overflow-hidden rounded-[var(--radius)] ring-1 ring-white/10">
          <Cover p={p} label={false} />
        </motion.div>
      </header>

      <div className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line md:grid-cols-2">
        <motion.div {...rise()}><Block label="Problem"><p>{p.problem}</p></Block></motion.div>
        <motion.div {...rise()}><Block label="Hard part"><p>{p.hard}</p></Block></motion.div>
      </div>

      <motion.div {...rise()} className="mt-px overflow-hidden rounded-[var(--radius)] border border-line">
        <Block label="Built">
          <ul className="space-y-3">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3"><span className="mt-[0.6em] size-1.5 flex-none rounded-full bg-accent" />{b}</li>
            ))}
          </ul>
        </Block>
      </motion.div>
    </article>
    <DemoSection p={p} delay={0.08 * n} />
    </>
  )
}

// Demo gets its own wider container. The video area takes the video's real shape (wide, square or
// portrait), fills the width, and is capped at ~80% of the screen height so it never overflows.
function DemoSection({ p, delay }: { p: Project; delay: number }) {
  const [ratio, setRatio] = useState(16 / 9)
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  useEffect(() => {
    const m = window.matchMedia('(max-width: 767px)')
    const on = () => setNarrow(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  // phone: box takes the video's own shape. PC: never narrower than 5:4, so typed commands fit;
  // tall/square videos sit centred on black inside it.
  const box = narrow ? ratio : Math.max(ratio, 1.25)
  useEffect(() => {
    if (!p.demo) return
    const v = document.createElement('video')
    v.preload = 'metadata'
    v.onloadedmetadata = () => v.videoWidth && setRatio(v.videoWidth / v.videoHeight)
    v.src = p.demo
    return () => { v.onloadedmetadata = null; v.src = '' }
  }, [p.demo])

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-8 max-w-[1600px] px-[max(3vw,12px)] pb-8"
    >
      <div className="mx-auto" style={p.demo ? { width: `min(100%, calc((80vh - 46px) * ${box}))` } : { maxWidth: 1200 }}>
        <div className="mb-4 font-mono text-[13px] uppercase tracking-widest text-mute">Run it</div>
        <TerminalReplay lines={p.terminal} title={`~/${p.slug} — zsh`} video={p.demo} aspect={p.demo ? box : undefined} big />
      </div>
    </motion.section>
  )
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="h-full bg-bg p-[clamp(20px,3vw,36px)]">
      <div className="mb-3 font-mono text-[13px] uppercase tracking-widest text-accent">{label}</div>
      <div className="text-[clamp(17px,1.8vw,22px)] leading-[1.45]">{children}</div>
    </div>
  )
}

function LiveBtn({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full bg-accent pl-5 pr-6 text-[16px] font-semibold text-black shadow-[0_10px_30px_-10px_var(--accent)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <span className="relative flex size-2.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-black/60" />
        <span className="relative size-2.5 rounded-full bg-black" />
      </span>
      Live demo
      <ArrowUpRight size={18} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

function DownloadBtn({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="group inline-flex h-12 items-center gap-3 rounded-full bg-accent pl-5 pr-6 text-[16px] font-semibold text-black shadow-[0_10px_30px_-10px_var(--accent)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <Download size={18} className="transition-transform duration-200 group-hover:translate-y-0.5" />
      <span><span className="sr-only">Download for </span>{label}</span>
    </a>
  )
}

function CodeBtn({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex h-12 items-center gap-3 rounded-full border border-line bg-surface pl-5 pr-6 text-[16px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
    >
      <span className="transition-transform duration-300 group-hover:rotate-[360deg]"><Github size={18} /></span>
      View code
    </a>
  )
}
