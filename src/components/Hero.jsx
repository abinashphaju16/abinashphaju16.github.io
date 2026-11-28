export default function Hero({ p }) {
  return (
    <header className="hero">
      <div className="wrap">
        <div>
          <p className="prompt">{p.handle}@phaju:~$ whoami</p>
          <h1>{p.name[0]} <span>{p.name[1]}</span></h1>
          <p className="role">{p.role}</p>
          <p className="lede">{p.lede}</p>
          <div className="actions">
            <a className="btn main" href="#work">View work</a>
            <a className="btn" href="#contact">Get in touch</a>
            <a className="btn" href={p.github}>GitHub</a>
          </div>
          <div className="facts">
            <span>location <b>{p.location}</b></span>
            <span><i className="dot"></i>status <b>{p.status}</b></span>
          </div>
        </div>
        <div className="photo">
          <img src={p.photo.src} width="1000" height="1000" alt={p.photo.alt} />
        </div>
      </div>
    </header>
  )
}
