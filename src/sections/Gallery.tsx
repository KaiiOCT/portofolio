import { GlowButton, ProjectCard } from '../components/ui'
import { contact, gallery } from '../data'

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="gallery__grid">
        {gallery.map((src) => (
          <ProjectCard key={src} src={src} />
        ))}
      </div>
      <div className="btn-row btn-row--center">
        <a href="#projects" className="text-link">
          Semua Proyek
        </a>
        <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
      </div>
    </section>
  )
}
