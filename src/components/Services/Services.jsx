import './Services.css'
import { services } from '../../data/services'

function Services() {
  return (
    <section className="services" id="servicos">
      <h2 className="services__title">Nossos Serviços</h2>

      <div className="services__grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <h3 className="service-card__title">{service.title}</h3>
            <p className="service-card__description">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services