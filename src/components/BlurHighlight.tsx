import { motion, type Variants } from 'motion/react'

// The paragraph blurs in word by word; [[phrases]] then get a marker highlight swept behind them.
const word: Variants = {
  hidden: { filter: 'blur(10px)', opacity: 0 },
  show: { filter: 'blur(0px)', opacity: 1, transition: { duration: 0.5 } },
}
const mark: Variants = {
  hidden: { backgroundSize: '0% 100%', color: 'var(--ink)' },
  show: { backgroundSize: '100% 100%', color: '#0d0d0c', transition: { duration: 0.45, delay: 0.5 } },
}

export function BlurHighlight({ text }: { text: string }) {
  return (
    <div className="space-y-8">
      {text.split(/\n\s*\n/).map((para, pi) => <Para key={pi} text={para} />)}
    </div>
  )
}

function Para({ text }: { text: string }) {
  const parts = text.split(/(\[\[.*?\]\])/g).filter(Boolean)
  return (
    <motion.p
      className="max-w-[46ch] text-[clamp(24px,3.4vw,40px)] font-medium leading-[1.35] tracking-[-0.01em] text-ink/75"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.035 }}
    >
      {parts.flatMap((part, i) => {
        if (part.startsWith('[['))
          return [
            <motion.span key={i} variants={word} className="inline-block">
              <motion.span
                variants={mark}
                className="rounded-[4px] bg-no-repeat px-1.5 [box-decoration-break:clone]"
                style={{ backgroundImage: 'linear-gradient(var(--accent), var(--accent))' }}
              >
                {part.slice(2, -2)}
              </motion.span>
            </motion.span>,
          ]
        return part.split(/(\s+)/).map((w, j) =>
          /^\s+$/.test(w) || w === '' ? (
            w
          ) : (
            <motion.span key={`${i}-${j}`} variants={word} className="inline-block">
              {w}
            </motion.span>
          ),
        )
      })}
    </motion.p>
  )
}
