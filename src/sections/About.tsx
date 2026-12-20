import { useRef } from 'react'
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { ProjectCard, Panel, Tags } from '../components/ui'
import { about } from '../data'

export default function About() {
  const track = useRef<HTMLDivElement>(null)
  const slide = (dir: number) => track.current?.scrollBy({ left: dir * 417, behavior: 'smooth' })

  return (
    <Panel id="about-me">
      <div className="split">
        <div className="stack">
          <h2 className="h-xl">Kenalan dengan {about.name}</h2>
          <p className="body-lg">{about.bio}</p>
          <hr />
          <Tags items={about.skills} />
          <hr />
          <ul className="exp">
            {about.experience.map(([role, company, years]) => (
              <li key={role + company}>
                <span>{role}</span>
                <span>{company}</span>
                <span>{years}</span>
              </li>
            ))}
          </ul>
        </div>
        <img className="photo photo--square" src={about.photo} alt={`Foto ${about.name}`} loading="lazy" />
      </div>

      <div className="recent">
        <h3 className="recent__title">
          Proyek Terbaru <ArrowDown className="recent__icon" size={16} />
        </h3>
        <hr />
        <div className="recent__wrap">
          <div className="recent__track" ref={track}>
            {about.recentWorks.map((src) => (
              <ProjectCard key={src} src={src} className="project--sm" />
            ))}
          </div>
          <button className="round-btn round-btn--prev" aria-label="Proyek sebelumnya" onClick={() => slide(-1)}>
            <ChevronLeft size={20} />
          </button>
          <button className="round-btn round-btn--next" aria-label="Proyek berikutnya" onClick={() => slide(1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </Panel>
  )
}
