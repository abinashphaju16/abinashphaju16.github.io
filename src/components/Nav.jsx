import { navLinks } from '../data.js'
import { useActiveSection } from '../hooks.js'

const ids = navLinks.map((l) => l.id)

export default function Nav({ handle }) {
  const active = useActiveSection(ids)
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <a className="brand" href="#top">{handle}<span>.</span></a>
        <ul>
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={active === l.id ? 'active' : undefined}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn main" href="#contact">Contact</a>
      </div>
    </nav>
  )
}
