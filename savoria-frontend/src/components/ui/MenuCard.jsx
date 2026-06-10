import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'
import styles from './MenuCard.module.css'

export default function MenuCard({ item }) {
  const { addItem } = useCart()

  const handleAdd = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      emoji: item.emoji || '🍽️',
    })
    toast.success(`${item.name} added to cart!`)
  }

  return (
    <div className={styles.card}>
      <div className={styles.img}>
        <span className={styles.emoji}>{item.emoji || '🍽️'}</span>
        {item.badge && <span className={styles.badge}>{item.badge}</span>}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.desc}>{item.description}</p>
        <div className={styles.footer}>
          <span className={styles.price}>${parseFloat(item.price).toFixed(2)}</span>
          <button className={styles.addBtn} onClick={handleAdd}>Add to Order</button>
        </div>
      </div>
    </div>
  )
}
