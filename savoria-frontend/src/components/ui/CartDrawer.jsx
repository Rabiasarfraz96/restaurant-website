import { useCart } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import styles from './CartDrawer.module.css'

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, updateQty, total, clearCart } = useCart()
  const navigate = useNavigate()

  const handleOrder = () => {
    if (items.length === 0) return toast.error('Your cart is empty!')
    onClose()
    navigate('/delivery')
    toast.success('Proceed to checkout on Delivery page!')
  }

  return (
    <>
      <div className={`${styles.overlay} ${open ? styles.visible : ''}`} onClick={onClose} />
      <aside className={`${styles.drawer} ${open ? styles.open : ''}`}>
        <div className={styles.header}>
          <h3>Your Order</h3>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span>🛒</span>
            <p>Your cart is empty</p>
            <button className="btn-dark" onClick={onClose}>Browse Menu</button>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {items.map(item => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.itemEmoji}>{item.emoji || '🍽️'}</div>
                  <div className={styles.itemInfo}>
                    <div className={styles.itemName}>{item.name}</div>
                    <div className={styles.itemPrice}>${(parseFloat(item.price) * item.qty).toFixed(2)}</div>
                  </div>
                  <div className={styles.itemQty}>
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                  <button className={styles.remove} onClick={() => removeItem(item.id)}>✕</button>
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <div className={styles.total}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="btn-primary" style={{width:'100%'}} onClick={handleOrder}>
                Place Order
              </button>
              <button className={styles.clearBtn} onClick={clearCart}>Clear Cart</button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
