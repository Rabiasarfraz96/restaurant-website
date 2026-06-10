import { useEffect, useState } from 'react'
import { menuService } from '../../services/api'
import toast from 'react-hot-toast'
import styles from './Dash.module.css'

const CATEGORIES = ['starters','mains','pasta','seafood','desserts','drinks']

const FALLBACK = [
  { id:1,  name:'Wagyu Tenderloin',   category:'mains',    price:'68.00', emoji:'🥩', badge:"Chef's Special", description:'200g wagyu, bone marrow butter, roasted vegetables', is_available:true },
  { id:2,  name:'Butter Lobster',     category:'seafood',  price:'54.00', emoji:'🦞', badge:'Popular',        description:'Atlantic lobster, herb butter, seasonal vegetables',  is_available:true },
  { id:3,  name:'Truffle Pasta',      category:'pasta',    price:'38.00', emoji:'🍝', badge:"Chef's Pick",    description:'Hand-rolled tagliatelle, shaved black truffle',        is_available:true },
  { id:4,  name:'Crème Brûlée',       category:'desserts', price:'18.00', emoji:'🍮', badge:'Classic',        description:'Classic French custard, caramelised sugar',            is_available:true },
  { id:5,  name:'Tuna Tartare',       category:'starters', price:'24.00', emoji:'🐟', badge:'Popular',        description:'Yellowfin tuna, avocado, sesame, crispy wontons',      is_available:true },
  { id:6,  name:'Wine Flight',        category:'drinks',   price:'42.00', emoji:'🍷', badge:'Sommelier Pick', description:'3 curated wines: white, rosé, and red selections',     is_available:true },
  { id:7,  name:'Duck Confit',        category:'mains',    price:'42.00', emoji:'🍗', badge:'',               description:'48-hour duck leg, cherry jus, potato gratin',          is_available:true },
  { id:8,  name:'Chocolate Fondant',  category:'desserts', price:'16.00', emoji:'🍫', badge:'Popular',        description:'Warm chocolate, salted caramel ice cream',             is_available:false },
]

const EMPTY_FORM = { name:'', category:'mains', price:'', emoji:'🍽️', badge:'', description:'', is_available:true }

export default function DashMenu() {
  const [items,   setItems]   = useState(FALLBACK)
  const [catFilter, setCatFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem]   = useState(null)
  const [form, setForm]           = useState(EMPTY_FORM)
  const [saving, setSaving]       = useState(false)

  useEffect(() => {
    menuService.getAll()
      .then(r => r.data.data?.length && setItems(r.data.data))
      .catch(() => {})
  }, [])

  const openAdd = () => { setEditItem(null); setForm(EMPTY_FORM); setShowModal(true) }
  const openEdit = (item) => { setEditItem(item); setForm({ ...item }); setShowModal(true) }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editItem) {
        await menuService.update(editItem.id, form)
        setItems(prev => prev.map(i => i.id === editItem.id ? { ...i, ...form } : i))
        toast.success('Item updated')
      } else {
        const res = await menuService.create(form)
        setItems(prev => [...prev, res.data.data || { ...form, id: Date.now() }])
        toast.success('Item added')
      }
    } catch {
      if (editItem) {
        setItems(prev => prev.map(i => i.id === editItem.id ? { ...i, ...form } : i))
      } else {
        setItems(prev => [...prev, { ...form, id: Date.now() }])
      }
      toast.success(editItem ? 'Item updated' : 'Item added')
    }
    setShowModal(false)
    setSaving(false)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this menu item?')) return
    try { await menuService.destroy(id) } catch {}
    setItems(prev => prev.filter(i => i.id !== id))
    toast.success('Item deleted')
  }

  const handleToggle = async (id) => {
    try { await menuService.toggle(id) } catch {}
    setItems(prev => prev.map(i => i.id === id ? { ...i, is_available: !i.is_available } : i))
    toast.success('Availability toggled')
  }

  const filtered = catFilter === 'all' ? items : items.filter(i => i.category === catFilter)

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Menu Manager</h2>
          <p className={styles.pageSubtitle}>{items.length} items · {items.filter(i=>i.is_available).length} available</p>
        </div>
        <div style={{ display:'flex', gap:'0.75rem' }}>
          <select className={styles.filterSelect} value={catFilter} onChange={e=>setCatFilter(e.target.value)}>
            <option value="all">All Categories</option>
            {CATEGORIES.map(c=><option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
          </select>
          <button className={styles.addBtn} onClick={openAdd}>+ Add Item</button>
        </div>
      </div>

      <div className={styles.mgmtGrid}>
        {filtered.map(item => (
          <div key={item.id} className={styles.mgmtCard} style={{ opacity: item.is_available ? 1 : 0.55 }}>
            <div className={styles.mgmtImg}>{item.emoji}</div>
            <div className={styles.mgmtBody}>
              <div className={styles.mgmtName}>{item.name}</div>
              <div className={styles.mgmtPrice}>${parseFloat(item.price).toFixed(2)} · {item.category}</div>
              <div style={{ fontSize:'0.78rem', color:'var(--text2)', marginBottom:'0.75rem', lineHeight:1.4 }}>{item.description?.slice(0,55)}{item.description?.length>55?'…':''}</div>
              <div className={styles.mgmtActions}>
                <button className={styles.actBtn} onClick={() => openEdit(item)}>Edit</button>
                <button className={styles.actBtn} onClick={() => handleToggle(item.id)}>
                  {item.is_available ? 'Hide' : 'Show'}
                </button>
                <button className={`${styles.actBtn} ${styles.actDanger}`} onClick={() => handleDelete(item.id)}>Del</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:300, display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem' }}>
          <div style={{ background:'#fff', borderRadius:'16px', padding:'2rem', width:'100%', maxWidth:'540px', maxHeight:'90vh', overflowY:'auto' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.3rem' }}>{editItem ? 'Edit Item' : 'Add Menu Item'}</h3>
              <button onClick={() => setShowModal(false)} style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer' }}>✕</button>
            </div>
            <form onSubmit={handleSave}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.settingLabel}>Name</label>
                  <input className={styles.settingInput} style={{ marginBottom:0 }} value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} required />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.settingLabel}>Category</label>
                  <select className={styles.settingInput} style={{ marginBottom:0 }} value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))}>
                    {CATEGORIES.map(c=><option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.settingLabel}>Price ($)</label>
                  <input type="number" step="0.01" className={styles.settingInput} style={{ marginBottom:0 }} value={form.price} onChange={e=>setForm(p=>({...p,price:e.target.value}))} required />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.settingLabel}>Emoji</label>
                  <input className={styles.settingInput} style={{ marginBottom:0 }} value={form.emoji} onChange={e=>setForm(p=>({...p,emoji:e.target.value}))} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.settingLabel}>Badge (optional)</label>
                <input className={styles.settingInput} value={form.badge} onChange={e=>setForm(p=>({...p,badge:e.target.value}))} placeholder="e.g. Popular, New, Chef's Pick" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.settingLabel}>Description</label>
                <textarea className={styles.settingInput} rows={3} value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))} required />
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'1.25rem' }}>
                <input type="checkbox" id="avail" checked={form.is_available} onChange={e=>setForm(p=>({...p,is_available:e.target.checked}))} />
                <label htmlFor="avail" style={{ fontSize:'0.88rem', cursor:'pointer' }}>Available on menu</label>
              </div>
              <div style={{ display:'flex', gap:'0.75rem' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ flex:1, padding:'0.75rem', borderRadius:'8px', border:'1px solid rgba(0,0,0,0.12)', background:'transparent', cursor:'pointer' }}>Cancel</button>
                <button type="submit" className={styles.addBtn} style={{ flex:1 }} disabled={saving}>{saving ? 'Saving…' : editItem ? 'Update Item' : 'Add Item'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
