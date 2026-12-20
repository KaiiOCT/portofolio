import { Badge, GlowButton, Marquee, Panel } from '../components/ui'
import { contact, testimonials } from '../data'

export default function Testimonials() {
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

      <Marquee speed={60}>
        {testimonials.reviews.map((r) => (
          <article key={r.name} className="review">
            <img className="review__avatar" src={r.avatar} alt={r.name} loading="lazy" />
            <h3 className="h-md">{r.name}</h3>
            <p className="body">{r.role}</p>
            <hr />
            <p className="review__quote">{r.quote}</p>
          </article>
        ))}
      </Marquee>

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
