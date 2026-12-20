import {
  AppWindow, ArrowLeftRight, Box, Command, Crop, Image, Megaphone, Package, Palette,
  PanelsTopLeft, PenLine, Presentation, Puzzle, Search, Shapes, Zap, type LucideIcon,
} from 'lucide-react'
import { Badge, GlowButton, Marquee, Panel, Tags } from '../components/ui'
import { contact, services } from '../data'

const cardIcons = [Crop, Command, Box, AppWindow]

const row1: [LucideIcon, string][] = [
  [Presentation, 'REST API'], [PenLine, 'CRUD'], [Image, 'Search & Filter'],
  [ArrowLeftRight, 'Midtrans'], [Package, 'Gemini API'], [Palette, 'RAG'],
]
const row2: [LucideIcon, string][] = [
  [Zap, 'pgvector'], [PanelsTopLeft, 'Semantic Search'], [Megaphone, 'Git'],
  [Shapes, 'GitHub'], [Search, 'VS Code'], [Puzzle, 'IntelliJ IDEA'],
]

const Pills = ({ items }: { items: [LucideIcon, string][] }) =>
  items.map(([Icon, label]) => (
    <span key={label} className="pill">
      <Icon size={16} strokeWidth={1.5} /> {label}
    </span>
  ))

export default function Services() {
  return (
    <Panel id="services">
      <div className="split">
        <div className="stack">
          <Badge>Keahlian</Badge>
          <h2 className="h-xxl">Keahlian</h2>
          <p className="body-xl">Bahasa pemrograman, framework, dan database yang saya pakai untuk membangun backend website.</p>
          <Tags items={services.tags} />
          <hr />
          <div className="btn-row">
            <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
            <GlowButton href="#projects">Lihat Proyek</GlowButton>
          </div>
        </div>
        <img className="photo" src={services.photo} alt="Foto Faris Rizky Ramadhan" loading="lazy" />
      </div>

      <div className="grid-2">
        {services.cards.map((c, i) => {
          const Icon = cardIcons[i]
          return (
            <article key={c.title} className="card service">
              <h3 className="service__title">
                <Icon size={22} strokeWidth={1.5} /> {c.title}
              </h3>
              <hr />
              <p className="body">{c.text}</p>
            </article>
          )
        })}
      </div>

      <div className="pill-rows">
        <Marquee speed={45}>
          <Pills items={row1} />
        </Marquee>
        <Marquee speed={45} reverse>
          <Pills items={row2} />
        </Marquee>
      </div>
    </Panel>
  )
}
