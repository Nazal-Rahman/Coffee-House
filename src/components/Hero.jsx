import { useState, useEffect, useRef } from 'react'
import { ChevronDown, Clock, MapPin } from 'lucide-react'
import './Hero.css'

function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero__bg">
        <div className="hero__overlay"></div>
        <div className="hero__grain"></div>
      </div>

      <div className="container hero__content">
        <div className={`hero__badge ${isVisible ? 'animate-fade-in' : ''}`}>
          <span className="hero__badge-dot"></span>
          Est. 2010 — Artisan Coffee
        </div>

        <h1 className={`hero__title ${isVisible ? 'animate-fade-in-up' : ''}`}>
          Where Every Cup<br />
          Tells a <span className="hero__title-accent">Story</span>
        </h1>

        <p className={`hero__subtitle ${isVisible ? 'animate-fade-in-up' : ''}`}>
          Handcrafted beverages made from the world's finest single-origin beans,
          roasted to perfection and served with passion in every sip.
        </p>

        <div className={`hero__actions ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <a href="#menu" className="btn btn--primary btn--lg">
            Explore Our Menu
          </a>
          <a href="#about" className="btn btn--outline btn--lg" style={{ borderColor: 'rgba(200,169,126,0.6)', color: '#C8A97E' }}>
            Our Story
          </a>
        </div>

        <div className={`hero__info ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="hero__info-item">
            <Clock size={18} strokeWidth={1.5} />
            <span>Mon–Sun: 7AM – 10PM</span>
          </div>
          <div className="hero__info-item">
            <MapPin size={18} strokeWidth={1.5} />
            <span>123 Brew Street, Downtown</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <a href="#about">
          <ChevronDown size={24} strokeWidth={1.5} />
        </a>
      </div>

      {/* Decorative coffee steam */}
      <div className="hero__steam-container">
        <div className="hero__steam hero__steam--1"></div>
        <div className="hero__steam hero__steam--2"></div>
        <div className="hero__steam hero__steam--3"></div>
      </div>
    </section>
  )
}

export default Hero
