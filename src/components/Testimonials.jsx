import { useState, useEffect, useRef } from 'react'
import { Star, Quote } from 'lucide-react'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Food Critic',
    text: 'Coffee House isn\'t just a café — it\'s an experience. Their single-origin Ethiopian pour-over changed my understanding of what coffee can be.',
    rating: 5,
  },
  {
    name: 'James Rodriguez',
    role: 'Regular Customer',
    text: 'I\'ve been coming here every morning for three years. The consistency of their craft and the warmth of their team keeps me coming back.',
    rating: 5,
  },
  {
    name: 'Emily Chen',
    role: 'Coffee Enthusiast',
    text: 'The attention to detail is extraordinary — from the latte art to the perfectly tempered milk. This is what premium coffee should be.',
    rating: 5,
  },
]

function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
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

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="testimonials" ref={sectionRef}>
      <div className="container">
        <div className={`testimonials__header ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="section-label">Testimonials</div>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            What Our Guests Say
          </h2>
        </div>

        <div className={`testimonials__carousel ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="testimonials__card">
            <Quote size={40} strokeWidth={1} className="testimonials__quote-icon" />
            <div className="testimonials__stars">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} size={18} fill="var(--color-caramel)" stroke="var(--color-caramel)" />
              ))}
            </div>
            <p className="testimonials__text">
              {testimonials[activeIndex].text}
            </p>
            <div className="testimonials__author">
              <div className="testimonials__avatar">
                {testimonials[activeIndex].name.charAt(0)}
              </div>
              <div>
                <div className="testimonials__name">{testimonials[activeIndex].name}</div>
                <div className="testimonials__role">{testimonials[activeIndex].role}</div>
              </div>
            </div>
          </div>

          <div className="testimonials__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot ${i === activeIndex ? 'testimonials__dot--active' : ''}`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
