import { Fragment } from 'react'
import ShaderBg from '../components/ShaderBg'
import { Badge, GlowButton, Marquee } from '../components/ui'
import { clientLogos } from '../data'

const title = 'Halo, saya Faris Rizky Ramadhan'
const lead =
  'Lulusan D3 Rekayasa Perangkat Lunak Aplikasi Telkom University 2026 (IPK 3.95). Saya membangun backend website dengan Laravel, Django, MySQL, dan PostgreSQL, dan tiga di antaranya telah memperoleh Hak Cipta.'

/** Word-by-word blur reveal: each word fades in, un-blurs and rises, one after another. */
const Words = ({ text, start, step }: { text: string; start: number; step: number }) =>
  text.split(' ').map((w, i) => (
    <Fragment key={i}>
      <span className="word" aria-hidden style={{ animationDelay: `${start + i * step}s` }}>
        {w}
      </span>{' '}
    </Fragment>
  ))

export default function Hero() {
  return (
    <section id="home" className="hero">
      <ShaderBg />
      <div className="hero__inner">
        <Badge glass>Backend Developer · Laravel &amp; Django</Badge>
        <h1 className="hero__title">
          <span className="sr-only">{title}</span>
          <Words text={title} start={0.3} step={0.1} />
        </h1>
        <p className="hero__lead">
          <span className="sr-only">{lead}</span>
          <Words text={lead} start={0.7} step={0.025} />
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
