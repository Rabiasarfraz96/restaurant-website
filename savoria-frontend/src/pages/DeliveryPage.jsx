import Footer from '../components/layout/Footer'
import MenuCard from '../components/ui/MenuCard'
import { useCart } from '../context/CartContext'
import { orderService } from '../services/api'
import toast from 'react-hot-toast'
import styles from './DeliveryPage.module.css'

const FEATURED = [
  { id:101, name:'Wagyu Smash Burger',    price:'28', emoji:'🍔', badge:'Bestseller', description:'Double wagyu patty, aged cheddar, house pickles, truffle aioli' },
  { id:102, name:'Omakase Sushi Box',     price:'48', emoji:'🍣', badge:'Popular',    description:'12-piece chef\'s selection, pickled ginger, wasabi, ponzu' },
  { id:103, name:'Mediterranean Bowl',    price:'22', emoji:'🥗', badge:'Healthy',    description:'Falafel, hummus, tabbouleh, roasted vegetables, tahini' },
  { id:104, name:'Classic Fish & Chips',  price:'26', emoji:'🐟', badge:'',           description:'Beer-battered cod, hand-cut chips, mushy peas, tartare sauce' },
  { id:105, name:'Truffle Mac & Cheese',  price:'24', emoji:'🧀', badge:'Comfort',    description:'Gruyère, parmesan, black truffle, crispy breadcrumb topping' },
  { id:106, name:'Mango Panna Cotta',     price:'14', emoji:'🥭', badge:'',           description:'Vanilla panna cotta, fresh mango compote, coconut cream' },
]

export default function DeliveryPage() {
  const { items, total, clearCart } = useCart()

  const handleCheckout = async () => {
    if (items.length === 0) return toast.error('Add items to your cart first!')
    try {
      await orderService.store({
        type: 'delivery',
        items: items.map(i => ({ menu_item_id: i.id, quantity: i.qty, price: i.price })),
        total,
      })
      clearCart()
      toast.success('Order placed! Estimated delivery: 25–35 minutes 🚚')
    } catch {
      toast.error('Could not place order. Please try again.')
    }
  }

  return (
    <>
      <div className={styles.hero}>
        <div className="container">
          <div className="section-badge" style={{ background:'rgba(201,168,76,0.15)', color:'var(--gold)', marginBottom:'1rem' }}>🚚 We Deliver</div>
          <h1 className={styles.heroTitle}>Hot Food at Your Door</h1>
          <p className={styles.heroDesc}>Restaurant-quality meals delivered in 30 minutes or less. No minimum order.</p>
          <div className={styles.trackBox}>
            <input className={styles.trackInput} placeholder="Enter your postcode or address…" />
            <button className={styles.trackBtn} onClick={() => toast.success('We deliver to your area! 🎉')}>
              Check Area
            </button>
          </div>
          <div className={styles.feats}>
            {[['⚡','30 Min Delivery','Or your next order is free'],
              ['📍','Live GPS Tracking','Know exactly where your food is'],
              ['📦','Eco Packaging','100% compostable materials'],
              ['💳','Easy Payment','Card, Apple Pay, Google Pay']].map(([icon,title,sub]) => (
              <div key={title} className={styles.feat}>
                <span>{icon}</span>
                <strong>{title}</strong>
                <small>{sub}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Order Now</div>
            <h2 className="section-title">Delivery Menu Highlights</h2>
          </div>
          <div className={styles.grid}>
            {FEATURED.map(item => <MenuCard key={item.id} item={item} />)}
          </div>

          {items.length > 0 && (
            <div className={styles.cartSummary}>
              <div className={styles.cartInfo}>
                <span>{items.reduce((s,i) => s + i.qty, 0)} items in cart</span>
                <span className={styles.cartTotal}>${total.toFixed(2)}</span>
              </div>
              <button className="btn-primary" onClick={handleCheckout}>
                Place Order — ${total.toFixed(2)}
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}
