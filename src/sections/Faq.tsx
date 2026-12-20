import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Badge, GlowButton, Panel, Tags } from '../components/ui'
import { contact, faq } from '../data'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <Panel id="faq">
      <div className="split split--top">
        <div className="stack">
          <Badge>FAQ</Badge>
          <h2 className="h-xxl">Tanya Jawab</h2>
          <p className="body-xl">Jawaban singkat tentang pendidikan, pengalaman, dan keahlian saya.</p>
          <img className="photo photo--wide" src={faq.photo} alt="Tampilan website Wayange" loading="lazy" />
          <Tags items={faq.tags} />
          <hr />
          <div className="btn-row">
            <GlowButton href={contact.bookingUrl}>Hubungi Saya</GlowButton>
          </div>
        </div>
        <div className="faq">
          {faq.items.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q} className={isOpen ? 'faq__item is-open' : 'faq__item'}>
                <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  {q}
                  <Plus className="faq__icon" size={18} strokeWidth={1.5} />
                </button>
                <div className="faq__a">
                  <p>{a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Panel>
  )
}
