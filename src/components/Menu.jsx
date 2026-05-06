import { useState, useEffect, useRef } from 'react'
import './Menu.css'

const menuItems = [
  {
    category: 'Signature Espresso',
    items: [
      { name: 'Classic Espresso', desc: 'Rich, bold, and perfectly extracted double shot', price: '$4.50', badge: '' },
      { name: 'Caramel Macchiato', desc: 'Vanilla-infused espresso with caramel drizzle', price: '$5.80', badge: 'Popular' },
      { name: 'Hazelnut Latte', desc: 'Smooth espresso with roasted hazelnut syrup', price: '$5.50', badge: '' },
      { name: 'Mocha Bliss', desc: 'Dark chocolate meets espresso in perfect harmony', price: '$6.20', badge: 'New' },
    ]
  },
  {
    category: 'Cold Brew & Iced',
    items: [
      { name: 'Nitro Cold Brew', desc: 'Nitrogen-infused for a velvety smooth finish', price: '$5.50', badge: 'Popular' },
      { name: 'Iced Vanilla Latte', desc: 'Chilled espresso with Madagascar vanilla', price: '$5.20', badge: '' },
      { name: 'Cold Brew Tonic', desc: 'Cold brew meets sparkling tonic water', price: '$5.80', badge: 'New' },
      { name: 'Iced Matcha Latte', desc: 'Ceremonial grade matcha with oat milk', price: '$6.00', badge: '' },
    ]
  },
  {
    category: 'Pastries & Bites',
    items: [
      { name: 'Almond Croissant', desc: 'Buttery layers with almond cream filling', price: '$4.20', badge: '' },
      { name: 'Banana Bread', desc: 'Moist and warm with walnuts and chocolate chips', price: '$3.80', badge: 'Popular' },
      { name: 'Blueberry Muffin', desc: 'Fresh blueberries in a tender crumb', price: '$3.50', badge: '' },
      { name: 'Avocado Toast', desc: 'Sourdough with smashed avocado and poached egg', price: '$7.50', badge: '' },
    ]
  }
]

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(0)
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
    <section id="menu" className="menu" ref={sectionRef}>
      <div className="container">
        <div className={`menu__header ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="section-label">Our Menu</div>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Curated for the<br />Discerning Palate
          </h2>
          <p className="menu__subtitle">
            Every item on our menu is crafted with intention — from bean selection to the final pour.
          </p>
        </div>

        <div className={`menu__tabs ${isVisible ? 'animate-fade-in-up' : ''}`}>
          {menuItems.map((cat, i) => (
            <button
              key={i}
              className={`menu__tab ${activeCategory === i ? 'menu__tab--active' : ''}`}
              onClick={() => setActiveCategory(i)}
            >
              {cat.category}
            </button>
          ))}
        </div>

        <div className="menu__items">
          {menuItems[activeCategory].items.map((item, i) => (
            <div
              key={i}
              className={`menu__item ${isVisible ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="menu__item-content">
                <div className="menu__item-header">
                  <h3 className="menu__item-name">{item.name}</h3>
                  {item.badge && <span className={`menu__item-badge ${item.badge === 'New' ? 'menu__item-badge--new' : ''}`}>{item.badge}</span>}
                </div>
                <p className="menu__item-desc">{item.desc}</p>
              </div>
              <div className="menu__item-price">{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MenuSection
