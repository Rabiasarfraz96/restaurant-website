import { useState, useEffect } from 'react'
import Footer from '../components/layout/Footer'
import MenuCard from '../components/ui/MenuCard'
import { menuService } from '../services/api'
import styles from './MenuPage.module.css'

const CATEGORIES = [
  { key: 'all',      label: 'All Items' },
  { key: 'starters', label: 'Starters' },
  { key: 'mains',    label: 'Mains' },
  { key: 'pasta',    label: 'Pasta & Risotto' },
  { key: 'seafood',  label: 'Seafood' },
  { key: 'desserts', label: 'Desserts' },
  { key: 'drinks',   label: 'Drinks' },
]

const FALLBACK = [
  { id:1,  name:'Burrata & Heirloom Tomato', category:'starters', price:'18', emoji:'🫙', badge:'',         description:'Fresh burrata, heirloom tomatoes, aged balsamic, basil oil' },
  { id:2,  name:'Tuna Tartare',              category:'starters', price:'24', emoji:'🐟', badge:'Popular',  description:'Yellowfin tuna, avocado, sesame, crispy wontons' },
  { id:3,  name:'Beef Carpaccio',            category:'starters', price:'22', emoji:'🥩', badge:'',         description:'Paper-thin wagyu, truffle oil, rocket, parmesan shavings' },
  { id:4,  name:'Wagyu Tenderloin',          category:'mains',    price:'68', emoji:'🥩', badge:"Chef's Special", description:'200g wagyu, bone marrow butter, roasted vegetables' },
  { id:5,  name:'Duck Confit',               category:'mains',    price:'42', emoji:'🍗', badge:'',         description:'48-hour duck leg, cherry jus, potato gratin' },
  { id:6,  name:'Rack of Lamb',              category:'mains',    price:'56', emoji:'🍖', badge:'Seasonal', description:'French-trimmed lamb, herbed crust, mint jus' },
  { id:7,  name:'Black Truffle Pasta',       category:'pasta',    price:'38', emoji:'🍝', badge:"Chef's Pick", description:'Hand-rolled tagliatelle, shaved black truffle, parmesan' },
  { id:8,  name:'Lobster Risotto',           category:'pasta',    price:'46', emoji:'🦞', badge:'Popular',  description:'Carnaroli rice, fresh lobster, saffron bisque' },
  { id:9,  name:'Wild Mushroom Ravioli',     category:'pasta',    price:'30', emoji:'🍝', badge:'',         description:'Ricotta stuffed, porcini cream, sage butter' },
  { id:10, name:'Butter Poached Lobster',    category:'seafood',  price:'54', emoji:'🦞', badge:'Popular',  description:'Atlantic lobster, herb butter, seasonal vegetables' },
  { id:11, name:'Sea Bass en Papillote',     category:'seafood',  price:'44', emoji:'🐟', badge:'',         description:'Wild sea bass, capers, olives, cherry tomatoes' },
  { id:12, name:'Scallops & Black Pudding',  category:'seafood',  price:'36', emoji:'🍤', badge:'New',      description:'Pan-seared scallops, cauliflower purée, micro herbs' },
  { id:13, name:'Vanilla Crème Brûlée',      category:'desserts', price:'18', emoji:'🍮', badge:'Classic',  description:'Classic French custard, caramelised sugar, fresh berries' },
  { id:14, name:'Dark Chocolate Fondant',    category:'desserts', price:'16', emoji:'🍫', badge:'Popular',  description:'Warm chocolate, salted caramel ice cream, honeycomb' },
  { id:15, name:'Vintage Wine Flight',       category:'drinks',   price:'42', emoji:'🍷', badge:'Sommelier Pick', description:'3 curated wines: white, rosé, and red selections' },
  { id:16, name:'Artisan Cocktails',         category:'drinks',   price:'18', emoji:'🍸', badge:'',         description:'Seasonal signature cocktails from our bar team' },
]

export default function MenuPage() {
  const [category, setCategory] = useState('all')
  const [items,    setItems]    = useState(FALLBACK)
  const [loading,  setLoading]  = useState(true)
  const [search,   setSearch]   = useState('')

  useEffect(() => {
    menuService.getAll()
      .then(r => r.data.data?.length && setItems(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = items.filter(i => {
    const matchCat  = category === 'all' || i.category === category
    const matchSearch = !search || i.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch && i.is_available !== false
  })

  return (
    <>
      {/* Hero */}
      <div className={styles.hero}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-badge" style={{ background:'rgba(201,168,76,0.15)', color:'var(--gold)' }}>Our Menu</div>
          <h1 className={styles.heroTitle}>Crafted with Passion</h1>
          <p className={styles.heroDesc}>Seasonal ingredients, timeless techniques. Every visit is a new discovery.</p>
          <div className={styles.searchWrap}>
            <input
              className={styles.searchInput}
              type="text"
              placeholder="Search dishes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.cats}>
            {CATEGORIES.map(c => (
              <button
                key={c.key}
                className={`${styles.catBtn} ${category === c.key ? styles.catActive : ''}`}
                onClick={() => setCategory(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className={styles.loading}>Loading menu…</div>
          ) : filtered.length === 0 ? (
            <div className={styles.empty}>No dishes found</div>
          ) : (
            <div className={styles.grid}>
              {filtered.map(item => <MenuCard key={item.id} item={item} />)}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}
