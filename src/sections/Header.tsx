import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { logo, nav } from '../data'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className={open ? 'header is-open' : 'header'}>
      <div className="header__bar">
        <a href="#home" className="header__logo" aria-label="Beranda Faris Rizky Ramadhan">
          <img src={logo} alt="Faris Rizky R." width={180} height={28} />
        </a>
        <nav className="header__nav" aria-label="Main">
          {nav.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="header__cta">
          <Sparkles size={18} strokeWidth={1.5} /> Hubungi Saya
        </a>
        <button className="header__burger" aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
