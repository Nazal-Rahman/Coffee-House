import { useState, useEffect, useRef } from 'react'
import './Gallery.css'

const galleryItems = [
  { emoji: '☕', title: 'Latte Art', desc: 'Rosetta perfection' },
  { emoji: '🫘', title: 'Fresh Beans', desc: 'Roasted daily' },
  { emoji: '🥐', title: 'Pastries', desc: 'Baked in-house' },
  { emoji: '🏠', title: 'Interior', desc: 'Cozy ambiance' },
  { emoji: '🌿', title: 'Garden Patio', desc: 'Outdoor seating' },
  { emoji: '🎶', title: 'Live Music', desc: 'Friday evenings' },
]

function Gallery() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="gallery" className="gallery" ref={sectionRef}>
      <div className="container">
        <div className={`gallery__header ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="section-label">Gallery</div>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            A Glimpse Inside
          </h2>
        </div>

        <div className="gallery__grid">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`gallery__item ${isVisible ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="gallery__item-inner">
                <span className="gallery__item-emoji">{item.emoji}</span>
                <div className="gallery__item-overlay">
                  <h3 className="gallery__item-title">{item.title}</h3>
                  <p className="gallery__item-desc">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
