import { Fragment, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function GlowButton({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a className="glow-btn" href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
      <span>{children}</span>
    </a>
  )
}

export function Badge({ children, glass = false }: { children: ReactNode; glass?: boolean }) {
  return (
    <div className={glass ? 'badge badge--glass' : 'badge'}>
      <i className="badge__dot" aria-hidden />
      {children}
    </div>
  )
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

export function ProjectCard({ src, label, onClick, className = '', style, hidden = false }: {
  src: string
  label: string
  onClick: () => void
  className?: string
  style?: CSSProperties
  hidden?: boolean
}) {
  return (
    <button
      type="button"
      className={`project ${className}`}
      style={style}
      onClick={onClick}
      aria-label={label}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <span className="project__shot">
        <img src={src} alt="" loading="lazy" />
        <span className="view-case" aria-hidden>
          Lihat Detail <ArrowUpRight size={16} strokeWidth={1.5} />
        </span>
      </span>
    </button>
  )
}

export function Panel({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`panel ${className}`}>
      <div className="container">{children}</div>
    </section>
  )
}

/**
 * Infinite horizontal loop: two identical groups shifted by -50%.
 * Each group repeats the content until it is wider than the marquee, otherwise a gap shows on wide screens.
 */
export function Marquee({ children, reverse = false, speed = 40 }: { children: ReactNode; reverse?: boolean; speed?: number }) {
  const box = useRef<HTMLDivElement>(null)
  const copiesRef = useRef(1)
  const [copies, setCopies] = useState(1)

  useLayoutEffect(() => {
    const fit = () => {
      const el = box.current
      const group = el?.querySelector<HTMLElement>('.marquee__group')
      if (!el || !group) return
      const single = group.offsetWidth / copiesRef.current
      const n = Math.max(1, Math.ceil(el.offsetWidth / single))
      if (n !== copiesRef.current) {
        copiesRef.current = n
        setCopies(n)
      }
    }
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [])

  const content = Array.from({ length: copies }, (_, i) => <Fragment key={i}>{children}</Fragment>)
  return (
    <div className="marquee" ref={box}>
      {/* duration scales with copies so the scroll speed stays the same */}
      <div className="marquee__track" style={{ animationDuration: `${speed * copies}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        <div className="marquee__group">{content}</div>
        <div className="marquee__group" aria-hidden>
          {content}
        </div>
      </div>
    </div>
  )
}
