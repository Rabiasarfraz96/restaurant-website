import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>SAVORIA<em> Bistro</em></Link>
            <p>A culinary destination bringing the world's finest flavours to your table. Open for dine-in, takeaway, and private events.</p>
            <div className={styles.socials}>
              {['Instagram', 'Facebook', 'TripAdvisor'].map(s => (
                <span key={s} className={styles.social}>{s}</span>
              ))}
            </div>
          </div>
          <div className={styles.col}>
            <h4>Navigate</h4>
            <ul>
              {[['/','Home'],['/menu','Menu'],['/delivery','Delivery'],['/reservations','Reservations'],['/contact','Contact']].map(([to,l]) => (
                <li key={to}><Link to={to}>{l}</Link></li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <h4>Hours</h4>
            <ul>
              <li>Mon–Thu: 12pm–10pm</li>
              <li>Fri–Sat: 12pm–12am</li>
              <li>Sunday: 1pm–9pm</li>
              <li style={{color:'var(--text3)',fontSize:'0.82rem'}}>Kitchen closes 1hr early</li>
            </ul>
          </div>
          <div className={styles.col}>
            <h4>Contact</h4>
            <ul>
              <li>+1 (555) 012-3456</li>
              <li>hello@savoria.com</li>
              <li>123 Gourmet Lane</li>
              <li>New York, NY 10001</li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© 2025 Savoria Bistro. All rights reserved.</span>
          <span>Privacy · Terms · Sitemap</span>
        </div>
      </div>
    </footer>
  )
}
