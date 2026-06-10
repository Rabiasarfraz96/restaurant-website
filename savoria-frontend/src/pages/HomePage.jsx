import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import MenuCard from '../components/ui/MenuCard'
import { menuService } from '../services/api'
import styles from './HomePage.module.css'

const FEATURES = [
  { icon: '🌿', title: 'Farm to Table',   desc: 'All ingredients sourced from local organic farms within 50 miles, every morning.' },
  { icon: '👨‍🍳', title: 'Master Chefs',   desc: 'Our award-winning chefs bring 20+ years of Michelin-starred experience to every plate.' },
  { icon: '🚚', title: 'Fast Delivery',   desc: 'Hot food at your door in 30 minutes or less. Real-time GPS tracking on every order.' },
  { icon: '📅', title: 'Easy Booking',    desc: 'Reserve your table in seconds. Instant confirmation via email and SMS reminders.' },
]

const TESTIMONIALS = [
  { name: 'Sarah Mitchell',  loc: 'New York, USA',   initials: 'SM', text: '"An extraordinary dining experience. Every dish was a masterpiece — flavours I\'ve never encountered before. Will absolutely return."' },
  { name: 'Jean-Luc Moreau', loc: 'Paris, France',   initials: 'JL', text: '"The truffle pasta alone is worth crossing the city for. Impeccable service, beautiful ambience. Savoria sets the gold standard."' },
  { name: 'Aisha Khan',      loc: 'Dubai, UAE',      initials: 'AK', text: '"Booked for our anniversary and the team made it truly special. The tasting menu is phenomenal — each course better than the last."' },
]

const FALLBACK_ITEMS = [
  { id: 1, name: 'Butter Poached Lobster', description: 'Fresh Atlantic lobster, herb butter, seasonal vegetables', price: '54', emoji: '🦞', badge: 'Popular' },
  { id: 2, name: 'Black Truffle Pasta',    description: 'Hand-rolled tagliatelle, shaved black truffle, parmesan',  price: '38', emoji: '🍝', badge: "Chef's Pick" },
  { id: 3, name: 'Vanilla Crème Brûlée',   description: 'Classic French custard, caramelised sugar, fresh berries', price: '18', emoji: '🍮', badge: 'Classic' },
]

export default function HomePage() {
  const [popular, setPopular] = useState(FALLBACK_ITEMS)

  useEffect(() => {
    menuService.getAll({ popular: true, limit: 3 })
      .then(r => r.data.data?.length && setPopular(r.data.data))
      .catch(() => {})
  }, [])

  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <div className={`${styles.heroLeft} fade-up`}>
            <div className="section-badge">⭐ Est. 2018 · Fine Dining</div>
            <h1 className={styles.heroTitle}>
              Where Every Dish<br />Tells a <em>Story</em>
            </h1>
            <p className={styles.heroDesc}>
              Authentic flavours crafted from locally sourced ingredients. Experience culinary artistry in an atmosphere designed for unforgettable moments.
            </p>
            <div className={styles.heroBtns}>
              <Link to="/reservations" className="btn-primary">Reserve a Table</Link>
              <Link to="/menu"         className="btn-outline">View Our Menu</Link>
            </div>
            <div className={styles.stats}>
              {[['4.9','Rating'],['12K+','Guests'],['80+','Dishes']].map(([n,l]) => (
                <div key={l} className={styles.stat}>
                  <span className={styles.statNum}>{n}</span>
                  <span className={styles.statLabel}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardImg}>🥩</div>
              <div className={styles.heroCardInfo}>
                <div className={styles.heroCardName}>Seared Wagyu Tenderloin</div>
                <div className={styles.heroCardPrice}>$68</div>
              </div>
              <div className={styles.heroCardTags}>
                <span>Chef's Special</span><span>Signature</span>
              </div>
              <div className={styles.heroCardRating}>⭐⭐⭐⭐⭐ 4.9 · 248 reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Why Choose Us</div>
            <h2 className="section-title">A Complete Dining Experience</h2>
            <p className="section-desc">From intimate dinners to grand celebrations, we cater to every occasion with passion and precision.</p>
          </div>
          <div className={styles.featuresGrid}>
            {FEATURES.map(f => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Popular</div>
            <h2 className="section-title">Guest Favourites</h2>
          </div>
          <div className={styles.menuGrid}>
            {popular.map(item => <MenuCard key={item.id} item={item} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/menu" className="btn-primary">See Full Menu →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Reviews</div>
            <h2 className="section-title">What Our Guests Say</h2>
          </div>
          <div className={styles.testGrid}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} className={styles.testCard}>
                <div className={styles.testStars}>★★★★★</div>
                <p className={styles.testText}>{t.text}</p>
                <div className={styles.testAuthor}>
                  <div className={styles.testAvatar}>{t.initials}</div>
                  <div>
                    <div className={styles.testName}>{t.name}</div>
                    <div className={styles.testLoc}>{t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className={styles.ctaBanner}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3vw,2.5rem)', marginBottom: '1rem', color: '#fff' }}>
            Ready for an Unforgettable Evening?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '2rem', fontSize: '1.05rem' }}>
            Join us tonight. Tables available for dine-in, private events, and group celebrations.
          </p>
          <Link to="/reservations" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
            Book Your Table Now
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
