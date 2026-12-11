import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { profile } from '@/data'

// A "credit card" that is really a dev ID. Tilts with the mouse, flips on click.
export function DevCard() {
  const [flipped, setFlipped] = useState(false)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 200, damping: 20 })
  const glareX = useTransform(mx, [-0.5, 0.5], ['0%', '100%'])

  return (
    <div className="[perspective:1400px]">
      <motion.button
        aria-label="Flip card"
        onClick={() => setFlipped((f) => !f)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          mx.set((e.clientX - r.left) / r.width - 0.5)
          my.set((e.clientY - r.top) / r.height - 0.5)
        }}
        onPointerLeave={() => { mx.set(0); my.set(0) }}
        style={{ rotateX: rx, rotateY: ry }}
        className="relative block aspect-[1.586] w-[min(88vw,420px)] cursor-pointer [transform-style:preserve-3d]"
      >
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        >
          {/* front: Apple-style orange card */}
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[18px] bg-[linear-gradient(140deg,#ff9a4d_0%,#f5762a_45%,#d9571a_100%)] p-6 text-left text-white shadow-[0_40px_80px_-30px_rgba(245,118,42,.6)] ring-1 ring-white/20 [backface-visibility:hidden]">
            <motion.div className="pointer-events-none absolute inset-0 opacity-50 mix-blend-soft-light" style={{ background: useTransform(glareX, (g) => `radial-gradient(circle at ${g} 20%, white, transparent 55%)`) }} />
            <div className="flex items-start justify-between">
              <div className="text-[17px] font-semibold">AK.</div>
              <div className="h-8 w-11 rounded-md bg-gradient-to-br from-[#f3dc9a] to-[#b8902f] shadow-inner" />
            </div>
            <div className="font-mono text-[clamp(17px,4.2vw,23px)] tracking-[0.12em] [text-shadow:0_1px_0_rgba(255,255,255,.35),0_-1px_0_rgba(0,0,0,.25)]">
              {profile.githubHandle.toUpperCase()}
            </div>
            <div className="flex items-end justify-between text-[12px]">
              <div>
                <div className="tracking-wider text-white/70">CARDHOLDER</div>
                <div className="text-[15px] font-medium uppercase">{profile.name}</div>
              </div>
              <div className="text-right">
                <div className="tracking-wider text-white/70">GRADUATES</div>
                <div className="font-mono text-[15px]">08/{profile.gradYear.slice(2)}</div>
              </div>
            </div>
          </div>
          {/* back */}
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[18px] bg-surface text-left ring-1 ring-line [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="mt-6 h-11 bg-black" />
            <div className="flex flex-1 flex-col justify-center gap-1.5 px-6 font-mono text-[14px]">
              <div><span className="text-mute">mail </span>{profile.email}</div>
              <div><span className="text-mute">code </span>C++ · Python · Java</div>
              <div><span className="text-mute">into </span>CV · game dev · CP</div>
            </div>
            <div className="px-6 pb-5 text-[13px] text-mute">Tap to flip back</div>
          </div>
        </motion.div>
      </motion.button>
    </div>
  )
}
