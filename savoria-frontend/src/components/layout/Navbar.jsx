import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import CartDrawer from '../ui/CartDrawer'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [cartOpen,    setCartOpen]    = useState(false)
  const { count }    = useCart()
  const { user }     = useAuth()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.logo}>
            SAVORIA<em> Bistro</em>
          </Link>

          <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
            {[['/', 'Home'], ['/menu', 'Menu'], ['/delivery', 'Delivery'],
              ['/reservations', 'Reservations'], ['/contact', 'Contact']].map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={({ isActive }) => isActive ? styles.active : ''}
                  onClick={() => setMenuOpen(false)}>
                  {label}
                </NavLink>
              </li>
            ))}
            {user && (
              <li><NavLink to="/dashboard" className={({ isActive }) => isActive ? styles.active : ''}
                onClick={() => setMenuOpen(false)}>Dashboard</NavLink></li>
            )}
          </ul>

          <div className={styles.actions}>
            <button className={styles.cartBtn} onClick={() => setCartOpen(true)}>
              🛒
              {count > 0 && <span className={styles.cartBadge}>{count}</span>}
            </button>
            <Link to="/reservations" className={`btn-primary ${styles.cta}`}>
              Book a Table
            </Link>
            <button className={styles.burger} onClick={() => setMenuOpen(v => !v)}>
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
