import { Coffee, Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react'
import './Footer.css'

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <Coffee size={24} strokeWidth={1.5} />
              <span>Coffee House</span>
            </div>
            <p className="footer__brand-text">
              Crafting exceptional coffee experiences since 2010.
              Every cup is a journey, every sip a story.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Instagram">
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a href="#" className="footer__social-link" aria-label="Twitter">
                <Twitter size={18} strokeWidth={1.5} />
              </a>
              <a href="#" className="footer__social-link" aria-label="Facebook">
                <Facebook size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__links-title">Quick Links</h4>
            <a href="#home" className="footer__link">Home</a>
            <a href="#about" className="footer__link">About Us</a>
            <a href="#menu" className="footer__link">Menu</a>
            <a href="#contact" className="footer__link">Contact</a>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__links-title">Hours</h4>
            <p className="footer__link">Mon–Fri: 7AM – 10PM</p>
            <p className="footer__link">Saturday: 8AM – 11PM</p>
            <p className="footer__link">Sunday: 8AM – 9PM</p>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__links-title">Newsletter</h4>
            <p className="footer__newsletter-text">
              Get updates on new blends and exclusive offers.
            </p>
            <form className="footer__newsletter" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="footer__newsletter-input"
              />
              <button type="submit" className="footer__newsletter-btn">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2024 Coffee House. All rights reserved.
          </p>
          <button className="footer__back-to-top" onClick={scrollToTop} aria-label="Back to top">
            <ArrowUp size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
