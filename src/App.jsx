import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { Reveal, Tags, Section } from './components/ui.jsx'
import { profile, about, stack, projects, experience, education } from './data.js'

export default function App() {
  return (
    <>
      <Nav handle={profile.handle} />
      <main id="top">
        <Hero p={profile} />

        <Section id="about" label="01 / About" title="Servers, pipelines and networks.">
          <div className="about">
            <Reveal>{about.paragraphs.map((t) => <p key={t}>{t}</p>)}</Reveal>
            <Reveal as="dl">
              {about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </Reveal>
          </div>
        </Section>

        <Section id="stack" label="02 / Stack" title="What I work with.">
          <div className="stack">
            {stack.map((g) => (
              <Reveal key={g.title} className="group"><h3>{g.title}</h3><Tags items={g.items} /></Reveal>
            ))}
          </div>
        </Section>

        <Section id="work" label="03 / Selected work" title="Things I have built.">
          <div className="work">
            {projects.map((p) => (
              <Reveal as="article" key={p.title} className="card">
                <div className="term"><span className="dots"><i></i><i></i><i></i></span><span>{p.cmd}</span></div>
                <div className="body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <Tags items={p.tags} />
                  {p.link && <a className="more" href={p.link.href}>{p.link.label} &rarr;</a>}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="experience" label="04 / Experience" title="Where I have worked.">
          <ol className="timeline">
            {experience.map((j) => (
              <Reveal as="li" key={j.when}>
                <p className="when">{j.when}</p>
                <h3>{j.title}</h3>
                <p className="where">{j.where}</p>
                <ul>{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section id="education" label="05 / Education and training" title="How I learned.">
          <div className="edu">
            {education.map((e) => (
              <Reveal key={e.title} className="group">
                <p className="when">{e.when}</p><h3>{e.title}</h3><p>{e.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" className="contact" label="06 / Contact" title="Let’s build something reliable.">
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p>I am open to DevOps and infrastructure roles, remote or hybrid. Email is the quickest way to reach me.</p>
          <div className="actions">
            <a className="btn main" href={`mailto:${profile.email}`}>Send an email</a>
            <a className="btn" href={profile.github}>GitHub</a>
            <a className="btn" href={profile.linkedin}>LinkedIn</a>
          </div>
        </Section>
      </main>

      <footer>
        <div className="wrap">&copy; 2026 Abinash Phaju, {profile.location}</div>
      </footer>
    </>
  )
}
