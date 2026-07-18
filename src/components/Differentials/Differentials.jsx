import './Differentials.css'
import { differentials } from '../../data/differentials'

function Differentials() {
  return (
    <section className="differentials" id="differentials">
      <h2 className="differentials__title">Nossos Diferenciais</h2>

      <div className="differentials__grid">
        {differentials.map((item) => (
          <div className="differential-card" key={item.id}>
            <h3 className="differential-card__title">{item.title}</h3>
            <p className="differential-card__description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Differentials