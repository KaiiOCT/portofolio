import { useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Badge, GlowButton, ProjectCard } from '../components/ui'
import { contact, gallery, projects } from '../data'

type Project = (typeof projects.reviews)[number]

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
      <div className="gallery__grid">
        {gallery.map((src) => {
          const p = projects.reviews.find((r) => r.avatar === src)!
          return <ProjectCard key={src} src={src} name={p.name} onOpen={() => show(p)} />
        })}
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
