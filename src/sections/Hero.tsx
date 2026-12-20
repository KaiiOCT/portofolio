import ShaderBg from '../components/ShaderBg'
import { Badge, GlowButton, Marquee } from '../components/ui'
import { clientLogos } from '../data'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <ShaderBg />
      <div className="hero__inner">
        <Badge glass>Backend Developer · Laravel &amp; Django</Badge>
        <h1 className="hero__title">Halo, saya Faris Rizky Ramadhan</h1>
        <p className="hero__lead">
          Lulusan D3 Rekayasa Perangkat Lunak Aplikasi Telkom University 2026 (IPK 3.95). Saya membangun backend website dengan Laravel, Django, MySQL, dan PostgreSQL, dan tiga di antaranya telah memperoleh Hak Cipta.
        </p>
        <div className="btn-row btn-row--center">
          <GlowButton href="#contact">Hubungi Saya</GlowButton>
          <GlowButton href="#projects">Lihat Proyek</GlowButton>
        </div>
        <div className="scroll-hint" aria-hidden>
          <span>Gulir ke bawah</span>
          <i className="scroll-hint__line" />
          <i className="scroll-hint__mouse" />
          <i className="scroll-hint__line" />
          <span>untuk melihat proyek</span>
        </div>
        <div className="hero__logos">
          <Marquee speed={25}>
            {clientLogos.map((src) => (
              <img key={src} src={src} alt="Logo teknologi" height={27} />
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  )
}
