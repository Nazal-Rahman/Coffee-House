import { useState, useEffect, useRef } from 'react'
import { Coffee, Award, Heart } from 'lucide-react'
import './About.css'

function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: Coffee, value: '15+', label: 'Coffee Origins' },
    { icon: Award, value: '12', label: 'Awards Won' },
    { icon: Heart, value: '50K+', label: 'Happy Customers' },
  ]

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          <div className={`about__image-col ${isVisible ? 'animate-slide-left' : ''}`}>
            <div className="about__image-wrapper">
              <div className="about__image about__image--1">
                <div className="about__image-placeholder">
                  <Coffee size={48} strokeWidth={1} />
                  <span>Since 2010</span>
                </div>
              </div>
              <div className="about__image about__image--2">
                <div className="about__image-placeholder about__image-placeholder--dark">
                  <span>☕</span>
                  <span>Artisan Roasting</span>
                </div>
              </div>
              <div className="about__experience-badge">
                <span className="about__experience-number">14+</span>
                <span className="about__experience-text">Years of Excellence</span>
              </div>
            </div>
          </div>

          <div className={`about__content-col ${isVisible ? 'animate-slide-right' : ''}`}>
            <div className="section-label">Our Story</div>
            <h2 className="section-title">
              Crafting Moments,<br />
              One Cup at a Time
            </h2>
            <p className="about__text">
              Born from a passion for exceptional coffee, Coffee House has been a sanctuary
              for coffee lovers since 2010. We source our beans directly from sustainable farms
              across Ethiopia, Colombia, and Guatemala, ensuring every cup carries the rich
              heritage of its origin.
            </p>
            <p className="about__text about__text--muted">
              Our master roasters bring decades of expertise, carefully roasting each batch
              to unlock the unique flavor profiles hidden within every bean. From the first
              aroma to the last sip, we promise an experience that transcends the ordinary.
            </p>

            <div className="about__stats">
              {stats.map((stat, i) => (
                <div key={i} className="about__stat">
                  <div className="about__stat-icon">
                    <stat.icon size={22} strokeWidth={1.5} />
                  </div>
                  <div className="about__stat-value">{stat.value}</div>
                  <div className="about__stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
