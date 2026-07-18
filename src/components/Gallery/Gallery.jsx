import './Gallery.css'
import { galleryImages } from '../../data/gallery'

function Gallery() {
  return (
    <section className="gallery" id="galeria">
      <h2 className="gallery__title">Galeria</h2>
      <div className="gallery__grid">
        {galleryImages.map((item) => (
          <div className="gallery__item" key={item.id}>
            <img src={item.src} alt={item.alt} className="gallery__image" />
            <div className="gallery__overlay"></div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery