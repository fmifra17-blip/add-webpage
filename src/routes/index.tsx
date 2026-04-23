import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: SdotHome,
})

function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    el.querySelectorAll('.sdot-fade-up').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return ref
}

function SdotHome() {
  const pageRef = useFadeUp()

  return (
    <div ref={pageRef}>
      {/* Nav */}
      <nav className="sdot-nav">
        <a href="#" className="sdot-nav-logo">Sdot</a>
        <ul className="sdot-nav-links">
          <li><a href="#">New In</a></li>
          <li><a href="#">Bridal</a></li>
          <li><a href="#">Collections</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
        <button className="sdot-nav-cta">Inquire Now</button>
      </nav>

      {/* Hero */}
      <section className="sdot-hero">
        <div className="sdot-hero-text sdot-fade-up">
          <p className="sdot-hero-eyebrow">Exclusive Bridal Collection — 2026</p>
          <h1 className="sdot-hero-title">
            Crafted for<br />your most<br /><em>beautiful</em> day
          </h1>
          <p className="sdot-hero-desc">
            Exquisite South Asian bridal wear with intricate hand embroidery, rich fabrics, and timeless elegance. Every piece tells a story.
          </p>
          <div className="sdot-hero-cta">
            <button className="sdot-btn-primary">View Collection</button>
            <button className="sdot-btn-secondary">Book Appointment</button>
          </div>
        </div>
        <div className="sdot-hero-image">
          <img src="/sdot-hero.jpg" alt="Bridal Lehenga Set" />
          <div className="sdot-hero-tag">
            <p className="sdot-hero-tag-label">Featured piece</p>
            <p className="sdot-hero-tag-value">Bridal Lehenga Set</p>
            <p className="sdot-hero-tag-price">
              LKR{' '}
              <span className="sdot-price-old">32,000</span>{' '}
              <span style={{ color: '#8b1a1a' }}>24,000</span>{' '}
              <span className="sdot-price-badge">25% OFF</span>
            </p>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="sdot-marquee">
        <div className="sdot-marquee-inner">
          {['Bridal Collection 2026', 'Hand Embroidered', 'Premium Fabrics', 'Custom Tailoring Available', 'Sale — 25% Off'].flatMap((item, i) => [
            <span key={`a${i}`} className="sdot-marquee-item">{item}</span>,
            <span key={`d${i}`} className="sdot-marquee-dot"> · </span>,
          ])}
          {['Bridal Collection 2026', 'Hand Embroidered', 'Premium Fabrics', 'Custom Tailoring Available', 'Sale — 25% Off'].flatMap((item, i) => [
            <span key={`b${i}`} className="sdot-marquee-item">{item}</span>,
            <span key={`e${i}`} className="sdot-marquee-dot"> · </span>,
          ])}
        </div>
      </div>

      {/* Products section */}
      <div className="sdot-section-header sdot-fade-up">
        <div>
          <h2 className="sdot-section-title">Our Collection</h2>
          <p className="sdot-section-sub">Handcrafted bridal &amp; occasion wear</p>
        </div>
        <a href="#" className="sdot-section-link">View all</a>
      </div>

      <div className="sdot-products">
        <div className="sdot-product-card sdot-fade-up">
          <div className="sdot-product-img">
            <img src="/sdot-product-1.jpg" alt="Grey Bridal Lehenga" />
            <span className="sdot-product-badge gold">Featured</span>
          </div>
          <p className="sdot-product-name">Grey Bridal Lehenga</p>
          <p className="sdot-product-sub">Grey &amp; Maroon · Hand Embroidered · With Dupatta</p>
          <p className="sdot-product-price">
            LKR <span className="sdot-price-old">32,000</span>{' '}
            <span style={{ color: '#8b1a1a' }}>24,000</span>{' '}
            <span className="sdot-price-badge">25% OFF</span>
          </p>
          <button className="sdot-add-btn">Inquire About This Piece</button>
        </div>

        <div className="sdot-product-card sdot-fade-up" style={{ transitionDelay: '0.1s' }}>
          <div className="sdot-product-img">
            <img src="/sdot-product-2.jpg" alt="Embroidered Lehenga Set" />
            <span className="sdot-product-badge">New</span>
          </div>
          <p className="sdot-product-name">Embroidered Lehenga Set</p>
          <p className="sdot-product-sub">Maroon &amp; Silver · Sequin Work · Bridal</p>
          <p className="sdot-product-price">
            LKR <span className="sdot-price-old">32,000</span>{' '}
            <span style={{ color: '#8b1a1a' }}>24,000</span>{' '}
            <span className="sdot-price-badge">25% OFF</span>
          </p>
          <button className="sdot-add-btn">Inquire About This Piece</button>
        </div>

        <div className="sdot-product-card sdot-fade-up" style={{ transitionDelay: '0.2s' }}>
          <div className="sdot-product-img">
            <div className="sdot-placeholder-img">
              <div className="sdot-placeholder-shape" />
            </div>
            <span className="sdot-product-badge">Coming Soon</span>
          </div>
          <p className="sdot-product-name">Your Next Piece</p>
          <p className="sdot-product-sub">Add your product here</p>
          <p className="sdot-product-price" style={{ color: 'var(--mid)' }}>Price TBC</p>
          <button className="sdot-add-btn">Contact Us</button>
        </div>
      </div>

      {/* Featured */}
      <div className="sdot-featured sdot-fade-up">
        <div>
          <p className="sdot-featured-label">Sdot Bridal Studio</p>
          <h3 className="sdot-featured-title">
            Where <em>tradition</em><br />meets elegance
          </h3>
          <p className="sdot-featured-desc">
            Each piece in our collection is carefully crafted with premium fabrics and detailed embroidery. We offer custom tailoring to make every outfit uniquely yours.
          </p>
          <button className="sdot-featured-cta">Book a Consultation</button>
        </div>
        <div className="sdot-featured-image">
          <img src="/sdot-featured.jpg" alt="Sdot Bridal Studio" />
        </div>
      </div>

      {/* Footer */}
      <footer className="sdot-footer">
        <div className="sdot-footer-top">
          <div>
            <p className="sdot-footer-brand">Sdot</p>
            <p className="sdot-footer-tagline">
              Exquisite South Asian bridal and occasion wear. Handcrafted with love in Akkaraipattu, Sri Lanka.
            </p>
          </div>
          <div>
            <p className="sdot-footer-col-title">Collections</p>
            <ul className="sdot-footer-links">
              <li><a href="#">Bridal Lehengas</a></li>
              <li><a href="#">Sarees</a></li>
              <li><a href="#">Occasion Wear</a></li>
              <li><a href="#">Accessories</a></li>
            </ul>
          </div>
          <div>
            <p className="sdot-footer-col-title">Contact</p>
            <ul className="sdot-footer-links">
              <li><a href="#">Visit Our Store</a></li>
              <li><a href="#">WhatsApp Us</a></li>
              <li><a href="#">Appointments</a></li>
              <li><a href="#">Custom Orders</a></li>
            </ul>
          </div>
        </div>
        <div className="sdot-footer-bottom">
          <p className="sdot-footer-copy">© 2026 Sdot Fashion. Akkaraipattu, Sri Lanka.</p>
          <div className="sdot-footer-socials">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
