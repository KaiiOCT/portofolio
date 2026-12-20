import { GlowButton, ProjectCard } from '../components/ui'
import { contact, galleryColumns } from '../data'

export default function Gallery() {
  return (
    <section id="projects" className="gallery">
      <div className="gallery__grid">
        {galleryColumns.map((col, i) => (
          <div key={i} className={i === 1 ? 'gallery__col gallery__col--mid' : 'gallery__col'}>
            {col.map((src) => (
              <ProjectCard key={src} src={src} />
            ))}
          </div>
        ))}
      </div>
      <div className="btn-row btn-row--center">
        <a href="#testimonials" className="text-link">
          Semua Proyek
        </a>
        <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
      </div>
    </section>
  )
}
