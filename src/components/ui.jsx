import { useReveal } from '../hooks.js'

export function Reveal({ as: Tag = 'div', className = '', children }) {
  const [ref, shown] = useReveal()
  return <Tag ref={ref} className={`${className} reveal${shown ? ' in' : ''}`.trim()}>{children}</Tag>
}

export function Tags({ items }) {
  return <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>
}

export function Section({ id, label, title, className, children }) {
  return (
    <section id={id} className={className}>
      <div className="wrap">
        <p className="label">{label}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}
