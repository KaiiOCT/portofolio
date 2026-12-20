import type { ReactNode } from 'react'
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

export function ProjectCard({ src, className = '' }: { src: string; className?: string }) {
  return (
    <a href="#projects" className={`project ${className}`}>
      <img src={src} alt="Pratinjau proyek" loading="lazy" />
      <span className="view-case">
        Lihat Proyek <ArrowUpRight size={18} strokeWidth={1.5} />
      </span>
    </a>
  )
}

export function Panel({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`panel ${className}`}>
      <div className="container">{children}</div>
    </section>
  )
}

/** Infinite horizontal loop: content is rendered twice and shifted by -50%. */
export function Marquee({ children, reverse = false, speed = 40 }: { children: ReactNode; reverse?: boolean; speed?: number }) {
  return (
    <div className="marquee">
      <div className="marquee__track" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
