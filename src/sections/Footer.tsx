import ShaderBg from '../components/ShaderBg'
import { Badge } from '../components/ui'
import { contact } from '../data'

// lucide dropped brand logos, so these are inline paths.
const socials = [
  {
    label: 'Email',
    href: `mailto:${contact.email}`,
    path: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z',
  },
  {
    label: 'WhatsApp',
    href: contact.whatsapp,
    path: 'M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  },
]

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <ShaderBg />
      <div className="footer__cta">
        <Badge glass>Terbuka untuk Peluang Kerja</Badge>
        <h2 className="footer__title">Sedang mencari backend developer? Mari ngobrol tentang proyek atau posisi yang Anda tawarkan.</h2>
        <ul className="socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden>
                  <path d={s.path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="footer__bottom">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <span>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="text-link">WhatsApp +62-887-1204-141</a>
        </span>
        <span>© 2026 Faris Rizky Ramadhan</span>
      </div>
    </footer>
  )
}
