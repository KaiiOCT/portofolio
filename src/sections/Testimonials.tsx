import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Badge, GlowButton, Panel } from '../components/ui'
import { contact, testimonials } from '../data'

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null)
  // n = scroll positions (one dot each): 3 cards visible on desktop, so 5 projects give 3 dots.
  const [pos, setPos] = useState({ i: 0, n: 1 })
  const step = (t: HTMLElement) => {
    const [a, b] = t.children as unknown as HTMLElement[]
    return b ? b.offsetLeft - a.offsetLeft : t.clientWidth
  }
  const sync = () => {
    const t = track.current
    if (!t) return
    const s = step(t)
    setPos({ i: Math.round(t.scrollLeft / s), n: Math.round((t.scrollWidth - t.clientWidth) / s) + 1 })
  }
  const goTo = (i: number) => track.current?.scrollTo({ left: i * step(track.current), behavior: 'smooth' })

  useEffect(() => {
    sync()
    addEventListener('resize', sync)
    return () => removeEventListener('resize', sync)
  }, [])

  return (
    <Panel id="testimonials">
      <div className="split">
        <img className="photo" src={testimonials.photo} alt="Tampilan website Odeon Kampung Naga" loading="lazy" />
        <div className="stack">
          <Badge>Proyek</Badge>
          <h2 className="h-xxl">Proyek</h2>
          <p className="body-xl">Proyek magang, tugas akhir, dan tugas mata kuliah yang saya kerjakan sebagai backend developer.</p>
          <div className="btn-row">
            <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
            <GlowButton href="#services">Lihat Keahlian</GlowButton>
          </div>
        </div>
      </div>

      <div className="recent">
        <div className="recent__track" ref={track} onScroll={sync}>
          {testimonials.reviews.map((r) => (
            <article key={r.name} className="review">
              <img className="review__shot" src={r.avatar} alt={`Tampilan website ${r.name}`} loading="lazy" />
              <h3 className="h-md">{r.name}</h3>
              <p className="body">{r.role}</p>
              <hr />
              <p className="review__quote">{r.quote}</p>
            </article>
          ))}
        </div>
        <div className="recent__nav">
          <button className="round-btn" aria-label="Proyek sebelumnya" disabled={pos.i === 0} onClick={() => goTo(pos.i - 1)}>
            <ChevronLeft size={20} />
          </button>
          <div className="dots">
            {Array.from({ length: pos.n }, (_, i) => (
              <button key={i} className={i === pos.i ? 'dot is-active' : 'dot'} aria-label={`Geser ke posisi ${i + 1}`} onClick={() => goTo(i)} />
            ))}
          </div>
          <button className="round-btn" aria-label="Proyek berikutnya" disabled={pos.i === pos.n - 1} onClick={() => goTo(pos.i + 1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <dl className="stats">
        {testimonials.stats.map(([n, label]) => (
          <div key={n}>
            <dt className="h-md">{n}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  )
}
