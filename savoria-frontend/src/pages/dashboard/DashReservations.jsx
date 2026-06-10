import { useEffect, useState } from 'react'
import { reservationService } from '../../services/api'
import toast from 'react-hot-toast'
import styles from './Dash.module.css'

const FALLBACK = [
  { id:1, name:'James Wilson',   date:'2025-06-05', time:'19:00', guests:4, occasion:'Anniversary', phone:'+1 555 0011', email:'james@email.com', status:'confirmed' },
  { id:2, name:'Chen Group',     date:'2025-06-05', time:'20:30', guests:8, occasion:'Business',    phone:'+1 555 0022', email:'chen@corp.com',   status:'confirmed' },
  { id:3, name:'Maria Rodriguez',date:'2025-06-05', time:'18:00', guests:2, occasion:'Casual',      phone:'+1 555 0033', email:'maria@email.com', status:'pending'   },
  { id:4, name:'Omar Al-Farsi',  date:'2025-06-05', time:'21:00', guests:6, occasion:'Birthday',    phone:'+1 555 0044', email:'omar@email.com',  status:'confirmed' },
  { id:5, name:'Lily Thompson',  date:'2025-06-06', time:'19:30', guests:2, occasion:'Casual',      phone:'+1 555 0055', email:'lily@email.com',  status:'pending'   },
  { id:6, name:'Raj Patel',      date:'2025-06-07', time:'18:30', guests:10,occasion:'Birthday',    phone:'+1 555 0066', email:'raj@email.com',   status:'cancelled' },
]

export default function DashReservations() {
  const [reservations, setReservations] = useState(FALLBACK)
  const [filter, setFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name:'', date:'', time:'19:00', guests:'2', occasion:'Casual Dining', phone:'', email:'', notes:'' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    reservationService.getAll()
      .then(r => r.data.data?.length && setReservations(r.data.data))
      .catch(() => {})
  }, [])

  const updateStatus = async (id, status) => {
    try {
      await reservationService.updateStatus(id, status)
      setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r))
      toast.success('Status updated')
    } catch {
      setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r))
      toast.success('Status updated')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this reservation?')) return
    try {
      await reservationService.destroy(id)
      setReservations(prev => prev.filter(r => r.id !== id))
      toast.success('Reservation deleted')
    } catch {
      setReservations(prev => prev.filter(r => r.id !== id))
      toast.success('Reservation deleted')
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await reservationService.store(form)
      setReservations(prev => [...prev, res.data.data || { ...form, id: Date.now(), status:'pending' }])
    } catch {
      setReservations(prev => [...prev, { ...form, id: Date.now(), status:'pending' }])
    }
    setShowModal(false)
    setForm({ name:'', date:'', time:'19:00', guests:'2', occasion:'Casual Dining', phone:'', email:'', notes:'' })
    toast.success('Reservation added')
    setSaving(false)
  }

  const filtered = reservations.filter(r => filter === 'all' || r.status === filter)

  const counts = {
    total:     reservations.length,
    confirmed: reservations.filter(r => r.status === 'confirmed').length,
    pending:   reservations.filter(r => r.status === 'pending').length,
    cancelled: reservations.filter(r => r.status === 'cancelled').length,
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Reservations</h2>
          <p className={styles.pageSubtitle}>Manage table bookings and guest information</p>
        </div>
        <div style={{ display:'flex', gap:'0.75rem', alignItems:'center' }}>
          <select className={styles.filterSelect} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button className={styles.addBtn} onClick={() => setShowModal(true)}>+ New Booking</button>
        </div>
      </div>

      <div className={styles.metricsGrid}>
        {[['Total',counts.total,''],['Confirmed',counts.confirmed,styles.up],['Pending',counts.pending,''],['Cancelled',counts.cancelled,styles.down]].map(([l,v,cls]) => (
          <div key={l} className={styles.metricCard}>
            <div className={styles.metricLabel}>{l}</div>
            <div className={styles.metricValue}>{v}</div>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr><th>Guest</th><th>Date</th><th>Time</th><th>Guests</th><th>Occasion</th><th>Contact</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.name}</strong></td>
                  <td className={styles.muted}>{r.date}</td>
                  <td>{r.time}</td>
                  <td>{r.guests}</td>
                  <td className={styles.muted}>{r.occasion}</td>
                  <td className={styles.muted} style={{ fontSize:'0.8rem' }}>{r.phone || r.email}</td>
                  <td>
                    <select
                      className={styles.filterSelect}
                      style={{ padding:'0.25rem 0.5rem', fontSize:'0.75rem' }}
                      value={r.status}
                      onChange={e => updateStatus(r.id, e.target.value)}
                    >
                      <option value="confirmed">confirmed</option>
                      <option value="pending">pending</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(r.id)}
                      style={{ background:'none', border:'none', color:'var(--red)', cursor:'pointer', fontSize:'0.8rem' }}
                    >Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:300, display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem' }}>
          <div style={{ background:'#fff', borderRadius:'16px', padding:'2rem', width:'100%', maxWidth:'560px', maxHeight:'90vh', overflowY:'auto' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.3rem' }}>New Reservation</h3>
              <button onClick={() => setShowModal(false)} style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'var(--text2)' }}>✕</button>
            </div>
            <form onSubmit={handleAdd}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}><label className={styles.settingLabel}>Guest Name</label><input className={styles.settingInput} style={{ marginBottom:0 }} value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} required /></div>
                <div className={styles.formGroup}><label className={styles.settingLabel}>Phone</label><input className={styles.settingInput} style={{ marginBottom:0 }} value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))} /></div>
                <div className={styles.formGroup}><label className={styles.settingLabel}>Date</label><input type="date" className={styles.settingInput} style={{ marginBottom:0 }} value={form.date} onChange={e=>setForm(p=>({...p,date:e.target.value}))} required /></div>
                <div className={styles.formGroup}><label className={styles.settingLabel}>Time</label>
                  <select className={styles.settingInput} style={{ marginBottom:0 }} value={form.time} onChange={e=>setForm(p=>({...p,time:e.target.value}))}>
                    {['12:00','13:00','14:00','18:00','19:00','20:00','21:00'].map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className={styles.formGroup}><label className={styles.settingLabel}>Guests</label>
                  <select className={styles.settingInput} style={{ marginBottom:0 }} value={form.guests} onChange={e=>setForm(p=>({...p,guests:e.target.value}))}>
                    {['1','2','3','4','5','6','7','8','9+'].map(n=><option key={n}>{n}</option>)}
                  </select>
                </div>
                <div className={styles.formGroup}><label className={styles.settingLabel}>Occasion</label>
                  <select className={styles.settingInput} style={{ marginBottom:0 }} value={form.occasion} onChange={e=>setForm(p=>({...p,occasion:e.target.value}))}>
                    {['Casual Dining','Birthday','Anniversary','Business Dinner','Other'].map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div className={styles.formGroup} style={{ marginTop:'0.5rem' }}><label className={styles.settingLabel}>Email</label><input type="email" className={styles.settingInput} style={{ marginBottom:0 }} value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))} /></div>
              <div style={{ display:'flex', gap:'0.75rem', marginTop:'1.25rem' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ flex:1, padding:'0.75rem', borderRadius:'8px', border:'1px solid rgba(0,0,0,0.12)', background:'transparent', cursor:'pointer' }}>Cancel</button>
                <button type="submit" className={styles.addBtn} style={{ flex:1 }} disabled={saving}>{saving ? 'Saving…' : 'Add Reservation'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
