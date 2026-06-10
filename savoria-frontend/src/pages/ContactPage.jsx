import { useState } from 'react'
import Footer from '../components/layout/Footer'
import toast from 'react-hot-toast'
import api from '../services/api'
import styles from './ContactPage.module.css'

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/contact', form)
      toast.success('Message sent! We\'ll get back to you within 24 hours.')
      setForm({ name:'', email:'', subject:'', message:'' })
    } catch {
      toast.error('Failed to send. Please email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className={styles.hero}>
        <div className="container" style={{ textAlign:'center' }}>
          <div className="section-badge" style={{ background:'rgba(201,168,76,0.15)', color:'var(--gold)' }}>Get in Touch</div>
          <h1 className={styles.heroTitle}>Contact Us</h1>
          <p className={styles.heroDesc}>We'd love to hear from you. Reach out for bookings, events, or just to say hello.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.contactInfo}>
              <h3>Visit Us</h3>
              {[['📍','Address','123 Gourmet Lane\nNew York, NY 10001'],
                ['📞','Phone','+1 (555) 012-3456'],
                ['📧','Email','hello@savoria.com'],
                ['🕐','Hours','Mon–Sat: 12pm–12am\nSun: 1pm–9pm']].map(([icon,label,val]) => (
                <div key={label} className={styles.infoItem}>
                  <div className={styles.infoIcon}>{icon}</div>
                  <div>
                    <strong>{label}</strong>
                    <span style={{ whiteSpace:'pre-line' }}>{val}</span>
                  </div>
                </div>
              ))}
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              <h3>Send a Message</h3>
              <div className={styles.row}>
                <div className={styles.group}>
                  <label>Name</label>
                  <input value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))} placeholder="Your name" required />
                </div>
                <div className={styles.group}>
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} placeholder="your@email.com" required />
                </div>
              </div>
              <div className={styles.group}>
                <label>Subject</label>
                <input value={form.subject} onChange={e => setForm(p=>({...p,subject:e.target.value}))} placeholder="What's this about?" required />
              </div>
              <div className={styles.group}>
                <label>Message</label>
                <textarea rows={5} value={form.message} onChange={e => setForm(p=>({...p,message:e.target.value}))} placeholder="Your message…" required />
              </div>
              <button type="submit" className="btn-primary" style={{width:'100%'}} disabled={loading}>
                {loading ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
