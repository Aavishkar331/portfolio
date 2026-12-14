import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import type { TermLine } from '@/data'

// Types each command, prints its output, then the next. Starts when scrolled into view.
export function TerminalReplay({ lines, title = 'zsh', play, video, big, aspect }: { lines: TermLine[]; title?: string; play?: boolean; video?: string; big?: boolean; aspect?: number }) {
  const [done, setDone] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.5 })
  const inView = play ?? seen
  const [shown, setShown] = useState<{ text: string; cmd: boolean }[]>([])
  const [typing, setTyping] = useState('')

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(lines.map((l) => ({ text: l.cmd ?? l.out ?? '', cmd: !!l.cmd })))
      setDone(true)
      return
    }
    let cancelled = false
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
    ;(async () => {
      for (const l of lines) {
        if (cancelled) return
        if (l.cmd) {
          for (let i = 1; i <= l.cmd.length; i++) {
            if (cancelled) return
            setTyping(l.cmd.slice(0, i))
            await wait(28)
          }
          await wait(250)
          setTyping('')
          setShown((s) => [...s, { text: l.cmd!, cmd: true }])
        } else if (l.out) {
          await wait(350)
          setShown((s) => [...s, { text: l.out!, cmd: false }])
        }
      }
      if (!cancelled) {
        await wait(700)
        if (!cancelled) setDone(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [inView, lines])

  const txt = big ? 'text-[clamp(14px,1.5vw,18px)] leading-[1.9]' : 'text-[14px] leading-7'
  return (
    <div ref={ref} className={`flex flex-col overflow-hidden rounded-[var(--radius)] border border-line bg-[#0a0a09] font-mono ${video && !aspect ? 'h-full' : ''}`}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="flex-1 truncate pr-12 text-center text-[13px] text-mute">{title}</span>
      </div>
      <div className={`relative overflow-hidden p-4 ${txt} ${video && !aspect ? 'min-h-[240px] flex-1' : ''}`} style={video && aspect ? { aspectRatio: aspect } : undefined}>
        {shown.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {l.cmd ? (<><span className="text-mute">~ </span><span className="text-accent">❯ </span>{l.text}</>) : <span className={l.text.startsWith('✓') ? 'text-[#4ade80]' : 'pl-4 text-mute'}>{l.text}</span>}
          </div>
        ))}
        {!(video && done) && (
          <div className="whitespace-pre-wrap break-words">
            <span className="text-mute">~ </span><span className="text-accent">❯ </span>
            {typing}
            <span className="ml-0.5 inline-block h-[1em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-ink" />
          </div>
        )}
        {/* after the commands run, the terminal turns into the demo video */}
        {video && (
          <div className={`absolute inset-0 bg-black transition-opacity duration-700 ${done ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
            {done && <video src={video} className="h-full w-full object-contain" autoPlay muted loop playsInline />}
            <div className="absolute right-3 top-3 rounded-md bg-black/60 px-2 py-1 text-[12px] text-ink/80">▶ live run</div>
          </div>
        )}
      </div>
    </div>
  )
}
