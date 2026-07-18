import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar__container">
        <div className="navbar__logo">Studio K</div>

        <button className="navbar__toggle" aria-label="Abrir menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className="navbar__menu">
          <ul className="navbar__links">
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#galeria">Galeria</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
          <a href="#contato" className="navbar__cta">Agendar</a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar