import { useState, useEffect, useRef } from 'react'
import { Leaf, Globe, Flame, Sparkles } from 'lucide-react'
import './Features.css'

const features = [
  {
    icon: Leaf,
    title: 'Sustainably Sourced',
    desc: 'Direct trade from ethical farms. Every bean has a traceable origin story that supports farming communities.'
  },
  {
    icon: Globe,
    title: 'Global Origins',
    desc: 'From Ethiopian Yirgacheffe to Colombian Supremo — we curate the world\'s finest single-origin beans.'
  },
  {
    icon: Flame,
    title: 'Small Batch Roasted',
    desc: 'Each batch is roasted in-house by our master roasters, ensuring peak freshness and flavor complexity.'
  },
  {
    icon: Sparkles,
    title: 'Artisan Crafted',
    desc: 'Our baristas are trained in the art of extraction, creating beverages that are as beautiful as they are delicious.'
  },
]

function Features() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" className="features" ref={sectionRef}>
      <div className="container">
        <div className={`features__header ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="section-label">Why Choose Us</div>
          <h2 className="section-title" style={{ textAlign: 'center', color: 'var(--color-cream)' }}>
            The Coffee House<br />Difference
          </h2>
        </div>

        <div className="features__grid">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`features__card ${isVisible ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="features__card-icon">
                <feature.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="features__card-title">{feature.title}</h3>
              <p className="features__card-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
