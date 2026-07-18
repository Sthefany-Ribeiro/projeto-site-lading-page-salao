import './Hero.css'
import heroImage from '../../assets/hero.png'

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__content">
        <h1 className="hero__title">Autocuidado que valoriza você</h1>
        <p className="hero__subtitle">
          Cabelo, unhas, cílios, sobrancelhas e epilação em um espaço pensado para o seu bem-estar.
        </p>
        <a href="#contato" className="hero__cta">Agendar horário</a>
      </div>

      <div className="hero__image">
        <img src={heroImage} alt="Interior do Studio K" />
      </div>
    </section>
  )
}

export default Hero