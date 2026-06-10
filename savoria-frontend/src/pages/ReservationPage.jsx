import { useState } from 'react'
import Footer from '../components/layout/Footer'
import { reservationService } from '../services/api'
import toast from 'react-hot-toast'
import styles from './ReservationPage.module.css'

const INFO = [
  { icon: '📍', label: 'Address',       value: '123 Gourmet Lane, New York, NY 10001' },
  { icon: '🕐', label: 'Hours',         value: 'Mon–Sat 12pm–12am · Sun 1pm–9pm' },
  { icon: '📞', label: 'Phone',         value: '+1 (555) 012-3456' },
  { icon: '📧', label: 'Email',         value: 'reservations@savoria.com' },
]

export default function ReservationPage() {
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', phone: '',
    date: '', time: '19:00', guests: '2', occasion: 'Casual Dining', notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await reservationService.store(form)
      setSuccess(true)
      toast.success('Reservation confirmed! Check your email.')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className={styles.page}>
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-badge" style={{ background:'rgba(201,168,76,0.15)', color:'var(--gold)' }}>Reservations</div>
              <h2 className="section-title" style={{ color:'#fff' }}>Book Your Table</h2>
              <p className="section-desc" style={{ color:'rgba(255,255,255,0.6)' }}>
                We'll send a confirmation within minutes.
              </p>
            </div>

            <div className={styles.grid}>
              <div className={styles.info}>
                <h3>Plan Your Visit</h3>
                <p>Whether it's a birthday, anniversary, business dinner, or a spontaneous date night — we have the perfect setting for you.</p>
                {INFO.map(i => (
                  <div key={i.label} className={styles.infoItem}>
                    <div className={styles.infoIcon}>{i.icon}</div>
                    <div>
                      <strong>{i.label}</strong>
                      <span>{i.value}</span>
                    </div>
                  </div>
                ))}
                <div className={styles.privateBox}>
                  <p className={styles.privateTitle}>Private Events</p>
                  <p>Planning something special? We offer exclusive buyouts and private dining rooms for groups of 10–120 guests.</p>
                </div>
              </div>

              <div className={styles.formWrap}>
                {success ? (
                  <div className={styles.successMsg}>
                    <span>🎉</span>
                    <h3>Reservation Confirmed!</h3>
                    <p>We've sent a confirmation to {form.email}. See you soon!</p>
                    <button className="btn-primary" onClick={() => setSuccess(false)}>Make Another</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className={styles.row}>
                      <div className={styles.group}>
                        <label>First Name</label>
                        <input name="first_name" value={form.first_name} onChange={handleChange} placeholder="John" required />
                      </div>
                      <div className={styles.group}>
                        <label>Last Name</label>
                        <input name="last_name" value={form.last_name} onChange={handleChange} placeholder="Smith" required />
                      </div>
                    </div>
                    <div className={styles.row}>
                      <div className={styles.group}>
                        <label>Email</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@email.com" required />
                      </div>
                      <div className={styles.group}>
                        <label>Phone</label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 555 000 0000" />
                      </div>
                    </div>
                    <div className={styles.row}>
                      <div className={styles.group}>
                        <label>Date</label>
                        <input type="date" name="date" value={form.date} onChange={handleChange} required min={new Date().toISOString().split('T')[0]} />
                      </div>
                      <div className={styles.group}>
                        <label>Time</label>
                        <select name="time" value={form.time} onChange={handleChange}>
                          {['12:00','13:00','14:00','18:00','19:00','20:00','21:00'].map(t => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className={styles.row}>
                      <div className={styles.group}>
                        <label>Party Size</label>
                        <select name="guests" value={form.guests} onChange={handleChange}>
                          {['1','2','3','4','5','6','7','8'].map(n => (
                            <option key={n} value={n}>{n} {n === '1' ? 'Guest' : 'Guests'}</option>
                          ))}
                          <option value="9+">9+ Guests</option>
                        </select>
                      </div>
                      <div className={styles.group}>
                        <label>Occasion</label>
                        <select name="occasion" value={form.occasion} onChange={handleChange}>
                          {['Casual Dining','Birthday','Anniversary','Business Dinner','Other'].map(o => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className={styles.group}>
                      <label>Special Requests</label>
                      <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
                        placeholder="Dietary requirements, allergies, or special arrangements..." />
                    </div>
                    <button type="submit" className={styles.submitBtn} disabled={loading}>
                      {loading ? 'Confirming…' : 'Confirm Reservation'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
