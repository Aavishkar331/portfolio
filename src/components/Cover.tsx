import type { Project } from '@/data'
import { cn } from '@/lib/utils'

// Uses the screenshot if you add one, else a generated cover in the project's hue.
export function Cover({ p, className, label = true }: { p: Project; className?: string; label?: boolean }) {
  if (p.cover)
    return <img src={p.cover} alt={p.title} className={cn('h-full w-full object-cover', className)} loading="lazy" />
  return (
    <div
      className={cn('relative h-full w-full overflow-hidden', className)}
      style={{ background: `linear-gradient(150deg, hsl(${p.hue} 70% 55%), hsl(${p.hue + 30} 60% 22%))` }}
    >
      <svg className="absolute inset-0 h-full w-full opacity-25" aria-hidden>
        <defs>
          <pattern id={`g-${p.slug}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke="#000" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#g-${p.slug})`} />
      </svg>
      {label && <div className="absolute inset-x-5 bottom-5 text-[clamp(22px,3vw,34px)] font-semibold leading-none text-black/85">
        {p.title}
      </div>}
    </div>
  )
}
