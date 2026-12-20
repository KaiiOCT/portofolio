import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Badge, GlowButton, Panel } from '../components/ui'
import { contact, testimonials } from '../data'

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null)
  // Pages, not single cards: each dot shows the next set of visible cards (3 on desktop),
  // the last page clamped to the end, so 5 projects give 2 dots: RuteX–Puntang, then Puntang–WhiteWave.
  const [pos, setPos] = useState({ i: 0, n: 1 })
  const measure = (t: HTMLElement) => {
    const [a, b] = t.children as unknown as HTMLElement[]
    const step = b ? b.offsetLeft - a.offsetLeft : t.clientWidth
    const per = Math.max(1, Math.round(t.clientWidth / step)) // cards visible at once
    const last = Math.round((t.scrollWidth - t.clientWidth) / step) // index of the last card that can start a view
    return { step, per, last, n: Math.ceil(last / per) + 1 }
  }
  const sync = () => {
    const t = track.current
    if (!t) return
    const { step, per, last, n } = measure(t)
    const card = Math.round(t.scrollLeft / step)
    setPos({ i: card >= last ? n - 1 : Math.round(card / per), n })
  }
  const goTo = (p: number) => {
    const t = track.current
    if (!t) return
    const { step, per, last } = measure(t)
    t.scrollTo({ left: Math.min(p * per, last) * step, behavior: 'smooth' })
  }

  useEffect(() => {
    sync()
    addEventListener('resize', sync)
    return () => removeEventListener('resize', sync)
  }, [])

  return (
    <Panel id="projects">
      <div className="stack stack--head">
        <Badge>Proyek</Badge>
        <h2 className="h-xxl">Proyek</h2>
        <p className="body-xl">Proyek magang, tugas akhir, dan tugas mata kuliah yang saya kerjakan sebagai backend developer.</p>
        <div className="btn-row">
          <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
          <GlowButton href="#skills">Lihat Keahlian</GlowButton>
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
              <button key={i} className={i === pos.i ? 'dot is-active' : 'dot'} aria-label={`Halaman proyek ${i + 1}`} onClick={() => goTo(i)} />
            ))}
          </div>
          <button className="round-btn" aria-label="Proyek berikutnya" disabled={pos.i === pos.n - 1} onClick={() => goTo(pos.i + 1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </Panel>
  )
}
