import {
  Bot, Braces, Code, Database, FileSearch, Layers, ListFilter, Map, MessageSquare,
  Plug, ScanSearch, Sparkles, Table, TrendingUp, Wrench, type LucideIcon,
} from 'lucide-react'
import { Badge, GlowButton, Marquee, Panel, Tags } from '../components/ui'
import { contact, services } from '../data'

const cardIcons = [Code, Layers, Database, Plug, Wrench]

// Pita berisi kemampuan dari pengalaman proyek di CV.
const row1: [LucideIcon, string][] = [
  [Sparkles, 'Gemini Embedding'], [Bot, 'RAG'], [Braces, 'Vector Embedding'],
  [ScanSearch, 'Semantic Search'], [FileSearch, 'JSON Extraction'], [Database, 'pgvector'],
]
const row2: [LucideIcon, string][] = [
  [MessageSquare, 'Chatbot LLM'], [Table, 'Pengelolaan Data'], [ListFilter, 'Search & Filter'],
  [TrendingUp, 'Laporan Pendapatan'], [Map, 'Rekomendasi Destinasi'], [Code, 'Itinerary Wisata'],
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
      <div className="stack stack--head">
        <Badge>Keahlian</Badge>
        <h2 className="h-xxl">Keahlian</h2>
        <p className="body-xl">Bahasa pemrograman, framework, dan database yang saya pakai untuk membangun backend website.</p>
        <div className="btn-row">
          <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
          <GlowButton href="#projects">Lihat Proyek</GlowButton>
        </div>
      </div>

      <div className="grid-2">
        {services.cards.map((c, i) => {
          const Icon = cardIcons[i]
          return (
            <article key={c.title} className="card service">
              <h3 className="service__title">
                <Icon size={22} strokeWidth={1.5} /> {c.title}
              </h3>
              <Tags items={c.items} />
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
