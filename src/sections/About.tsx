import { Panel, Tags } from '../components/ui'
import { about } from '../data'

export default function About() {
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

    </Panel>
  )
}
