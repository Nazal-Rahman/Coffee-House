import { useState, useEffect, useRef } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import './Contact.css'

function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', guests: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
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

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', phone: '', date: '', guests: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact__grid">
          <div className={`contact__info ${isVisible ? 'animate-slide-left' : ''}`}>
            <div className="section-label">Get in Touch</div>
            <h2 className="section-title">
              Visit Us or<br />Reserve a Table
            </h2>
            <p className="contact__text">
              Whether you're looking for a cozy corner to read or a vibrant spot
              to catch up with friends, we have the perfect seat waiting for you.
            </p>

            <div className="contact__details">
              <div className="contact__detail">
                <MapPin size={20} strokeWidth={1.5} />
                <div>
                  <div className="contact__detail-label">Location</div>
                  <div className="contact__detail-value">123 Brew Street, Downtown, NY 10001</div>
                </div>
              </div>
              <div className="contact__detail">
                <Phone size={20} strokeWidth={1.5} />
                <div>
                  <div className="contact__detail-label">Phone</div>
                  <div className="contact__detail-value">+1 (555) 123-4567</div>
                </div>
              </div>
              <div className="contact__detail">
                <Mail size={20} strokeWidth={1.5} />
                <div>
                  <div className="contact__detail-label">Email</div>
                  <div className="contact__detail-value">hello@coffeehouse.com</div>
                </div>
              </div>
              <div className="contact__detail">
                <Clock size={20} strokeWidth={1.5} />
                <div>
                  <div className="contact__detail-label">Hours</div>
                  <div className="contact__detail-value">Mon–Sun: 7:00 AM – 10:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div className={`contact__form-wrapper ${isVisible ? 'animate-slide-right' : ''}`}>
            <form className="contact__form" onSubmit={handleSubmit}>
              <h3 className="contact__form-title">Make a Reservation</h3>

              <div className="contact__form-row">
                <div className="contact__form-group">
                  <label className="contact__form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="contact__form-input"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="contact__form-group">
                  <label className="contact__form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="contact__form-input"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="contact__form-row">
                <div className="contact__form-group">
                  <label className="contact__form-label">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="contact__form-input"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className="contact__form-group">
                  <label className="contact__form-label">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="contact__form-input"
                    required
                  />
                </div>
              </div>

              <div className="contact__form-group">
                <label className="contact__form-label">Number of Guests</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="contact__form-input"
                  required
                >
                  <option value="">Select guests</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3-4">3–4 People</option>
                  <option value="5-6">5–6 People</option>
                  <option value="7+">7+ People</option>
                </select>
              </div>

              <div className="contact__form-group">
                <label className="contact__form-label">Special Requests</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="contact__form-input contact__form-textarea"
                  placeholder="Any special requests or dietary requirements..."
                  rows="4"
                ></textarea>
              </div>

              <button
                type="submit"
                className={`btn btn--primary btn--lg contact__form-submit ${submitted ? 'contact__form-submit--success' : ''}`}
                disabled={submitted}
              >
                {submitted ? '✓ Reservation Confirmed!' : (
                  <>
                    <Send size={18} strokeWidth={1.5} />
                    Reserve Now
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
