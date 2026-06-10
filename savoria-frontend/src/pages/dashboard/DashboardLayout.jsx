import { useState } from 'react'
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'
import styles from './DashboardLayout.module.css'

const NAV = [
  { section: 'Overview',    items: [
    { to: '/dashboard',              label: 'Overview',     icon: '📊', end: true },
    { to: '/dashboard/orders',       label: 'Orders',       icon: '🛒' },
  ]},
  { section: 'Operations',  items: [
    { to: '/dashboard/reservations', label: 'Reservations', icon: '📅' },
    { to: '/dashboard/menu',         label: 'Menu Manager', icon: '🍽️' },
  ]},
  { section: 'Settings',    items: [
    { to: '/dashboard/settings',     label: 'Settings',     icon: '⚙️' },
  ]},
]

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate         = useNavigate()
  const [sideOpen, setSideOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    toast.success('Logged out')
    navigate('/login')
  }

  return (
    <div className={styles.layout}>
      {/* Top bar */}
      <header className={styles.topbar}>
        <div className={styles.topbarLeft}>
          <button className={styles.burgerBtn} onClick={() => setSideOpen(v => !v)}>☰</button>
          <Link to="/" className={styles.logo}>SAVORIA<em> Admin</em></Link>
        </div>
        <div className={styles.topbarRight}>
          <Link to="/" className={styles.siteLink}>← View Site</Link>
          <div className={styles.user}>
            <div className={styles.avatar}>{(user?.name?.[0] || 'A').toUpperCase()}</div>
            <span>{user?.name || 'Admin'}</span>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className={styles.body}>
        {/* Sidebar */}
        <aside className={`${styles.sidebar} ${sideOpen ? styles.sideOpen : ''}`}>
          <nav>
            {NAV.map(section => (
              <div key={section.section}>
                <div className={styles.sideSection}>{section.section}</div>
                {section.items.map(item => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `${styles.sideItem} ${isActive ? styles.sideActive : ''}`
                    }
                    onClick={() => setSideOpen(false)}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sideOpen && <div className={styles.sideOverlay} onClick={() => setSideOpen(false)} />}

        {/* Main content */}
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
