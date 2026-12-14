import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, Check, Copy, FileText } from 'lucide-react'
import { Github, Linkedin } from '@/components/BrandIcons'
import { moreProjects, profile, projects, summary } from '@/data'
import { SpinShutter } from '@/components/SpinShutter'
import { Cover } from '@/components/Cover'
import { BlurHighlight } from '@/components/BlurHighlight'
import { DevCard } from '@/components/DevCard'
import { ProjectDetail } from '@/components/ProjectDetail'

const wrap = 'mx-auto max-w-[1200px] px-[max(5vw,20px)]'
const band = 'py-[clamp(56px,8vw,120px)]'

export default function App() {
  const { pathname, hash } = useLocation()
  // new page starts at the top; /#section jumps to that section
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 50)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className={`${wrap} flex flex-wrap justify-between gap-2 border-t border-line py-8 text-[13px] text-mute`}>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Tailwind and Motion</span>
      </footer>
    </>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <section className={`${wrap} ${band}`}>
        <BlurHighlight text={summary} />
      </section>
      <section id="projects" className={band}>
        <div className={wrap}>
          <h2 className="text-[clamp(28px,4vw,36px)] font-semibold tracking-tight">Projects</h2>
          <p className="mt-1 text-mute"><span className="hidden [@media(hover:hover)]:inline">Point at one to bring it into focus, click to open it.</span><span className="[@media(hover:hover)]:hidden">Swipe to spin, tap the front cover to open it.</span></p>
        </div>
        <SpinShutter projects={projects} />
      </section>
      <section className={`${wrap} ${band}`}>
        <h2 className="text-[clamp(28px,4vw,36px)] font-semibold tracking-tight">Also built</h2>
        <div className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line sm:grid-cols-2">
          {moreProjects.map((m) => (
            <a key={m.title} href={'href' in m ? m.href : undefined} target="_blank" rel="noreferrer" className="block bg-bg p-5 transition hover:bg-surface">
              <div className="font-medium">{m.title}</div>
              <div className="text-[15px] text-mute">{m.note}</div>
            </a>
          ))}
        </div>
      </section>
      <Contact />
    </>
  )
}

// One page per project: only its own scroll portal, then prev / next.
function ProjectPage() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return <Home />
  const p = projects[i]
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  return (
    <>
      <ProjectDetail key={p.slug} p={p} index={i} />
      <nav className={`${wrap} grid gap-4 py-16 sm:grid-cols-2`}>
        <Link to={`/projects/${prev.slug}`} className="group rounded-[var(--radius)] border border-line p-5 transition hover:border-accent">
          <div className="flex items-center gap-2 text-[13px] text-mute"><ArrowLeft size={16} /> Previous</div>
          <div className="mt-1 font-medium group-hover:text-accent">{prev.title}</div>
        </Link>
        <Link to={`/projects/${next.slug}`} className="group rounded-[var(--radius)] border border-line p-5 text-right transition hover:border-accent">
          <div className="flex items-center justify-end gap-2 text-[13px] text-mute">Next <ArrowRight size={16} /></div>
          <div className="mt-1 font-medium group-hover:text-accent">{next.title}</div>
        </Link>
      </nav>
      <div className={`${wrap} pb-16`}>
        <Link to="/#projects" className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-[15px] hover:border-accent hover:text-accent">
          <ArrowLeft size={18} /> All projects
        </Link>
      </div>
    </>
  )
}

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/95">
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <Link to="/" className="font-semibold">AK<span className="text-accent">.</span></Link>
        <nav className="flex gap-6 text-[15px] text-mute">
          <Link to="/#projects" className="hover:text-ink">Projects</Link>
          <Link to="/#contact" className="hover:text-ink">Contact</Link>
          <a href={profile.resume} className="hover:text-ink">Resume</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const words = profile.name.split(' ')
  return (
    <section id="top" className={`${wrap} relative flex min-h-[92svh] flex-col justify-end pb-[10vh] pt-32`}>
      <HeroStack />
      <div className="mb-6 font-mono text-[13px] text-accent">EEE @ BITS Pilani, Goa · Class of {profile.gradYear}</div>
      <h1 className="text-[clamp(52px,11vw,148px)] font-semibold leading-[0.9] tracking-[-0.04em]">
        {words.map((w, wi) => (
          <span key={wi} className="block overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 + wi * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.p
        className="mt-6 max-w-[34ch] text-[clamp(18px,2.2vw,24px)] text-mute"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        {profile.role}
      </motion.p>
      <motion.div
        className="mt-8 flex flex-wrap gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Link to="/#projects" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-black transition hover:brightness-110">
          See projects <ArrowDown size={18} />
        </Link>
        <a href={profile.resume} className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 transition hover:border-accent hover:text-accent">
          <FileText size={18} /> Resume
        </a>
      </motion.div>
    </section>
  )
}

// Three project covers fanned out on the right: a teaser of the album rail.
function HeroStack() {
  const picks = projects.slice(0, 3)
  return (
    <div aria-hidden className="pointer-events-none absolute right-[max(5vw,20px)] top-1/2 hidden -translate-y-1/2 xl:block">
      <div className="relative h-[280px] w-[240px]">
        {picks.map((p, i) => (
          <motion.div
            key={p.slug}
            className="absolute inset-0 overflow-hidden rounded-[var(--radius)] shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10"
            initial={{ opacity: 0, rotate: 0, x: 0, y: 40 }}
            animate={{ opacity: 1, rotate: (i - 1) * 9, x: (i - 1) * 55, y: Math.abs(i - 1) * 18 }}
            transition={{ delay: 0.4 + i * 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ zIndex: i === 1 ? 3 : 1 }}
          >
            <Cover p={p} label={false} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch { /* clipboard blocked */ }
  }
  return (
    <section id="contact" className={`${wrap} ${band} grid items-center gap-12 md:grid-cols-2`}>
      <div>
        <h2 className="text-[clamp(32px,5vw,52px)] font-semibold leading-[1.05] tracking-tight">Let's build something.</h2>
        <p className="mt-3 max-w-[40ch] text-mute">Open to summer 2027 internships in software, computer vision and game dev.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button onClick={copy} className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-black">
            {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? 'Copied' : profile.email}
          </button>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-12 place-items-center rounded-full border border-line hover:border-accent hover:text-accent"><Github size={20} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-12 place-items-center rounded-full border border-line hover:border-accent hover:text-accent"><Linkedin size={20} /></a>
        </div>
      </div>
      <div className="flex justify-center md:justify-end"><DevCard /></div>
    </section>
  )
}
