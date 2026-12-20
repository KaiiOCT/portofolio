import { Lightbulb, ListChecks, Rocket } from 'lucide-react'
import { Badge, GlowButton, Panel } from '../components/ui'
import { contact, process } from '../data'

const icons = [Lightbulb, ListChecks, Rocket]

export default function Process() {
  return (
    <Panel id="copyright">
      <div className="split split--top">
        <div className="stack stack--sticky">
          <Badge>Hak Kekayaan Intelektual</Badge>
          <h2 className="h-xxl">Hak Cipta</h2>
          <p className="body-xl">Tiga website yang saya kembangkan backend-nya telah tercatat sebagai Hak Cipta Program Komputer.</p>
          <div className="btn-row">
            <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
            <GlowButton href="#projects">Lihat Proyek</GlowButton>
          </div>
        </div>
        <div className="stack">
          {process.steps.map((s, i) => {
            const Icon = icons[i]
            return (
              <article key={s.title} className="card step">
                <span className="step__num">{i + 1}</span>
                <Icon size={24} strokeWidth={1.5} />
                <h3 className="h-md">{s.title}</h3>
                <hr />
                <p className="body">{s.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </Panel>
  )
}
