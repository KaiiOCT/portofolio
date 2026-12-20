import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Badge, GlowButton, ProjectCard } from '../components/ui'
import { contact, gallery, projects } from '../data'

type Project = (typeof projects.reviews)[number]
const items = gallery.map((src) => projects.reviews.find((r) => r.avatar === src)!)
const n = items.length

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const head = useRef<HTMLDivElement>(null)
  // The heading pushes the cards down; the cards still start where they did without it (on screen), so the drop stays visible.
  useLayoutEffect(() => {
    const h = head.current!
    const gap = parseFloat(getComputedStyle(h.parentElement!).rowGap)
    h.parentElement!.style.setProperty('--head', `${h.offsetHeight + gap}px`)
  }, [])
  const [open, setOpen] = useState<Project>()
  // carousel: the active card sits in the middle, the others are placed by their distance to it (looping)
  const [i, setI] = useState(0)
  const go = (k: number) => setI((k + n) % n)
  const touchX = useRef(0)
  const show = (p: Project) => {
    setOpen(p)
    dialog.current?.showModal()
  }

  return (
    <section id="projects" className="gallery">
      <div className="stack stack--head gallery__head" ref={head}>
        <Badge>Proyek</Badge>
        <h2 className="h-xxl">Proyek</h2>
        <p className="body-xl">Proyek magang, tugas akhir, dan tugas mata kuliah yang saya kerjakan sebagai backend developer.</p>
      </div>
      <div
        className="carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label="Proyek"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(i - 1)
          if (e.key === 'ArrowRight') go(i + 1)
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1)
        }}
      >
        {items.map((p, k) => {
          let d = (k - i + n) % n // shortest signed distance on the loop: -2..2 for 5 cards
          if (d > n / 2) d -= n
          const a = Math.abs(d)
          return (
            <ProjectCard
              key={p.name}
              src={p.avatar}
              className={d === 0 ? 'is-active' : ''}
              label={d === 0 ? `Lihat detail ${p.name}, ${p.role.split(' · ')[1]}` : `Tampilkan ${p.name}`}
              hidden={a > 1}
              style={{ '--d': d, '--a': a } as CSSProperties}
              onClick={() => (d === 0 ? show(p) : go(k))}
            />
          )
        })}
      </div>
      <div className="carousel__nav">
        <button className="round-btn" aria-label="Proyek sebelumnya" onClick={() => go(i - 1)}>
          <ChevronLeft size={20} />
        </button>
        <div className="dots">
          {items.map((p, k) => (
            <button
              key={p.name}
              className={k === i ? 'dot is-active' : 'dot'}
              aria-label={`Proyek ${k + 1}: ${p.name}`}
              aria-current={k === i || undefined}
              onClick={() => go(k)}
            />
          ))}
        </div>
        <button className="round-btn" aria-label="Proyek berikutnya" onClick={() => go(i + 1)}>
          <ChevronRight size={20} />
        </button>
        <p className="sr-only" aria-live="polite">
          Proyek {i + 1} dari {n}: {items[i].name}
        </p>
      </div>
      <div className="btn-row btn-row--center">
        <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
      </div>

      {/* native <dialog>: focus trap, Esc to close and the backdrop come from the browser */}
      <dialog
        ref={dialog}
        className="modal"
        aria-labelledby="modal-title"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {open && (
          <article className="modal__body">
            <button className="round-btn modal__close" aria-label="Tutup" onClick={() => dialog.current?.close()}>
              <X size={20} />
            </button>
            <img className="modal__shot" src={open.avatar} alt={`Tampilan website ${open.name}`} />
            <h3 id="modal-title" className="h-md">{open.name}</h3>
            <p className="body">{open.role}</p>
            <hr />
            <p className="modal__text">{open.quote}</p>
          </article>
        )}
      </dialog>
    </section>
  )
}
