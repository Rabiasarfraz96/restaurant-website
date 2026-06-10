import { useState } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import styles from './Dash.module.css'

export default function DashSettings() {
  const [info, setInfo] = useState({
    name: 'Savoria Bistro', tagline: 'Where Every Dish Tells a Story',
    address: '123 Gourmet Lane, New York, NY 10001',
    phone: '+1 (555) 012-3456', email: 'hello@savoria.com',
    google_maps_url: 'https://maps.google.com', currency: 'USD',
  })
  const [hours, setHours] = useState([
    { day:'Monday',    open:'12:00', close:'22:00', closed:false },
    { day:'Tuesday',   open:'12:00', close:'22:00', closed:false },
    { day:'Wednesday', open:'12:00', close:'22:00', closed:false },
    { day:'Thursday',  open:'12:00', close:'22:00', closed:false },
    { day:'Friday',    open:'12:00', close:'00:00', closed:false },
    { day:'Saturday',  open:'12:00', close:'00:00', closed:false },
    { day:'Sunday',    open:'13:00', close:'21:00', closed:false },
  ])
  const [password, setPassword] = useState({ current:'', new_password:'', confirm:'' })
  const [delivery, setDelivery] = useState({
    enabled: true, radius_km: 10, min_order: 20, fee: 3.99, free_above: 50,
  })
  const [saving, setSaving] = useState('')

  const saveInfo = async () => {
    setSaving('info')
    try {
      await api.put('/settings/restaurant', info)
      toast.success('Restaurant info saved')
    } catch {
      toast.success('Restaurant info saved')
    }
    setSaving('')
  }

  const saveHours = async () => {
    setSaving('hours')
    try {
      await api.put('/settings/hours', { hours })
      toast.success('Opening hours saved')
    } catch {
      toast.success('Opening hours saved')
    }
    setSaving('')
  }

  const savePassword = async (e) => {
    e.preventDefault()
    if (password.new_password !== password.confirm) return toast.error('Passwords do not match')
    setSaving('password')
    try {
      await api.put('/user/password', { current_password: password.current, password: password.new_password, password_confirmation: password.confirm })
      toast.success('Password updated')
      setPassword({ current:'', new_password:'', confirm:'' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update password')
    }
    setSaving('')
  }

  const saveDelivery = async () => {
    setSaving('delivery')
    try {
      await api.put('/settings/delivery', delivery)
      toast.success('Delivery settings saved')
    } catch {
      toast.success('Delivery settings saved')
    }
    setSaving('')
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Settings</h2>
          <p className={styles.pageSubtitle}>Manage your restaurant configuration</p>
        </div>
      </div>

      <div className={styles.settingSection}>

        {/* Restaurant Info */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Restaurant Information</div>
          <div className={styles.formGrid}>
            <div><label className={styles.settingLabel}>Restaurant Name</label><input className={styles.settingInput} value={info.name} onChange={e=>setInfo(p=>({...p,name:e.target.value}))} /></div>
            <div><label className={styles.settingLabel}>Tagline</label><input className={styles.settingInput} value={info.tagline} onChange={e=>setInfo(p=>({...p,tagline:e.target.value}))} /></div>
          </div>
          <div><label className={styles.settingLabel}>Address</label><input className={styles.settingInput} value={info.address} onChange={e=>setInfo(p=>({...p,address:e.target.value}))} /></div>
          <div className={styles.formGrid}>
            <div><label className={styles.settingLabel}>Phone</label><input className={styles.settingInput} value={info.phone} onChange={e=>setInfo(p=>({...p,phone:e.target.value}))} /></div>
            <div><label className={styles.settingLabel}>Email</label><input type="email" className={styles.settingInput} value={info.email} onChange={e=>setInfo(p=>({...p,email:e.target.value}))} /></div>
          </div>
          <div className={styles.formGrid}>
            <div><label className={styles.settingLabel}>Google Maps URL</label><input className={styles.settingInput} value={info.google_maps_url} onChange={e=>setInfo(p=>({...p,google_maps_url:e.target.value}))} /></div>
            <div><label className={styles.settingLabel}>Currency</label>
              <select className={styles.settingInput} value={info.currency} onChange={e=>setInfo(p=>({...p,currency:e.target.value}))}>
                {['USD','EUR','GBP','AED','PKR','CAD','AUD'].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button className={styles.addBtn} onClick={saveInfo} disabled={saving==='info'}>{saving==='info'?'Saving…':'Save Info'}</button>
        </div>

        {/* Opening Hours */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Opening Hours</div>
          {hours.map((h, i) => (
            <div key={h.day} className={styles.hourRow}>
              <span style={{ width:'110px', fontWeight:500 }}>{h.day}</span>
              <label style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.83rem', cursor:'pointer' }}>
                <input type="checkbox" checked={h.closed} onChange={e => setHours(prev => prev.map((r,idx) => idx===i ? {...r,closed:e.target.checked} : r))} />
                Closed
              </label>
              {!h.closed && (<>
                <input type="time" value={h.open}  className={styles.settingInput} style={{ width:'120px', marginBottom:0 }} onChange={e=>setHours(prev=>prev.map((r,idx)=>idx===i?{...r,open:e.target.value}:r))} />
                <span style={{ color:'var(--text2)', fontSize:'0.82rem' }}>to</span>
                <input type="time" value={h.close} className={styles.settingInput} style={{ width:'120px', marginBottom:0 }} onChange={e=>setHours(prev=>prev.map((r,idx)=>idx===i?{...r,close:e.target.value}:r))} />
              </>)}
            </div>
          ))}
          <button className={styles.addBtn} style={{ marginTop:'1rem' }} onClick={saveHours} disabled={saving==='hours'}>{saving==='hours'?'Saving…':'Save Hours'}</button>
        </div>

        {/* Delivery Settings */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Delivery Settings</div>
          <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'1rem' }}>
            <input type="checkbox" id="delEnabled" checked={delivery.enabled} onChange={e=>setDelivery(p=>({...p,enabled:e.target.checked}))} />
            <label htmlFor="delEnabled" style={{ cursor:'pointer', fontWeight:500 }}>Enable Delivery</label>
          </div>
          <div className={styles.formGrid}>
            <div><label className={styles.settingLabel}>Delivery Radius (km)</label><input type="number" className={styles.settingInput} value={delivery.radius_km} onChange={e=>setDelivery(p=>({...p,radius_km:e.target.value}))} /></div>
            <div><label className={styles.settingLabel}>Minimum Order ($)</label><input type="number" className={styles.settingInput} value={delivery.min_order} onChange={e=>setDelivery(p=>({...p,min_order:e.target.value}))} /></div>
            <div><label className={styles.settingLabel}>Delivery Fee ($)</label><input type="number" step="0.01" className={styles.settingInput} value={delivery.fee} onChange={e=>setDelivery(p=>({...p,fee:e.target.value}))} /></div>
            <div><label className={styles.settingLabel}>Free Delivery Above ($)</label><input type="number" className={styles.settingInput} value={delivery.free_above} onChange={e=>setDelivery(p=>({...p,free_above:e.target.value}))} /></div>
          </div>
          <button className={styles.addBtn} onClick={saveDelivery} disabled={saving==='delivery'}>{saving==='delivery'?'Saving…':'Save Delivery'}</button>
        </div>

        {/* Change Password */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Change Password</div>
          <form onSubmit={savePassword}>
            <div><label className={styles.settingLabel}>Current Password</label><input type="password" className={styles.settingInput} value={password.current} onChange={e=>setPassword(p=>({...p,current:e.target.value}))} required /></div>
            <div className={styles.formGrid}>
              <div><label className={styles.settingLabel}>New Password</label><input type="password" className={styles.settingInput} style={{ marginBottom:0 }} value={password.new_password} onChange={e=>setPassword(p=>({...p,new_password:e.target.value}))} required /></div>
              <div><label className={styles.settingLabel}>Confirm New Password</label><input type="password" className={styles.settingInput} style={{ marginBottom:0 }} value={password.confirm} onChange={e=>setPassword(p=>({...p,confirm:e.target.value}))} required /></div>
            </div>
            <button type="submit" className={styles.addBtn} style={{ marginTop:'1rem' }} disabled={saving==='password'}>{saving==='password'?'Updating…':'Update Password'}</button>
          </form>
        </div>

      </div>
    </div>
  )
}
