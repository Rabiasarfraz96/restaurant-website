import { useEffect, useState } from 'react'
import { orderService } from '../../services/api'
import toast from 'react-hot-toast'
import styles from './Dash.module.css'

const FALLBACK = [
  { id:'#1042', customer:'Alex Turner',   items:'Wagyu Tenderloin, Dessert',  type:'Dine-in',  time:'8:45 PM', amount:86,  status:'complete'   },
  { id:'#1041', customer:'Priya Sharma',  items:'Lobster, Truffle Pasta',     type:'Dine-in',  time:'8:30 PM', amount:124, status:'complete'   },
  { id:'#1040', customer:'Mike Johnson',  items:'Smash Burger, Fries',        type:'Delivery', time:'8:15 PM', amount:46,  status:'preparing'  },
  { id:'#1039', customer:'Emma Clarke',   items:'Sushi Box',                  type:'Delivery', time:'7:55 PM', amount:58,  status:'delivering' },
  { id:'#1038', customer:'David Lee',     items:'Pasta, Salad',               type:'Takeaway', time:'7:30 PM', amount:42,  status:'cancelled'  },
  { id:'#1037', customer:'Sophie Martin', items:'Tasting Menu (2)',           type:'Dine-in',  time:'7:00 PM', amount:180, status:'complete'   },
]

const STATUSES = ['all','complete','preparing','delivering','cancelled']

export default function DashOrders() {
  const [orders, setOrders]   = useState(FALLBACK)
  const [filter, setFilter]   = useState('all')
  const [type,   setType]     = useState('all')

  useEffect(() => {
    orderService.getAll()
      .then(r => r.data.data?.length && setOrders(r.data.data))
      .catch(() => {})
  }, [])

  const updateStatus = async (id, status) => {
    try {
      await orderService.updateStatus(id, status)
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
      toast.success('Status updated')
    } catch {
      toast.error('Could not update status')
    }
  }

  const filtered = orders.filter(o =>
    (filter === 'all' || o.status === filter) &&
    (type === 'all' || o.type.toLowerCase() === type)
  )

  const totals = {
    all:      orders.length,
    pending:  orders.filter(o => o.status === 'preparing' || o.status === 'delivering').length,
    cancelled:orders.filter(o => o.status === 'cancelled').length,
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Order Management</h2>
          <p className={styles.pageSubtitle}>Track and manage all orders in real time</p>
        </div>
        <div className={styles.filters}>
          <select className={styles.filterSelect} value={type} onChange={e => setType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="dine-in">Dine-in</option>
            <option value="delivery">Delivery</option>
            <option value="takeaway">Takeaway</option>
          </select>
          <select className={styles.filterSelect} value={filter} onChange={e => setFilter(e.target.value)}>
            {STATUSES.map(s => <option key={s} value={s}>{s === 'all' ? 'All Statuses' : s}</option>)}
          </select>
        </div>
      </div>

      <div className={styles.metricsGrid} style={{ gridTemplateColumns:'repeat(3,1fr)' }}>
        <div className={styles.metricCard}><div className={styles.metricLabel}>Total Orders</div><div className={styles.metricValue}>{totals.all}</div><div className={`${styles.metricChange} ${styles.up}`}>↑ 12 more than yesterday</div></div>
        <div className={styles.metricCard}><div className={styles.metricLabel}>In Progress</div><div className={styles.metricValue}>{totals.pending}</div><div className={styles.metricChange} style={{color:'var(--text2)'}}>Require action</div></div>
        <div className={styles.metricCard}><div className={styles.metricLabel}>Cancelled</div><div className={styles.metricValue}>{totals.cancelled}</div><div className={`${styles.metricChange} ${styles.down}`}>↑ 1 from yesterday</div></div>
      </div>

      <div className={styles.card}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr><th>Order #</th><th>Customer</th><th>Items</th><th>Type</th><th>Time</th><th>Amount</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td className={styles.orderId}>{o.id}</td>
                  <td>{o.customer}</td>
                  <td className={styles.muted}>{o.items}</td>
                  <td>{o.type}</td>
                  <td className={styles.muted}>{o.time}</td>
                  <td><strong>${o.amount}</strong></td>
                  <td><span className={`status-pill status-${o.status}`}>{o.status}</span></td>
                  <td>
                    <select
                      className={styles.filterSelect}
                      style={{ padding:'0.25rem 0.5rem', fontSize:'0.75rem' }}
                      value={o.status}
                      onChange={e => updateStatus(o.id, e.target.value)}
                    >
                      {['preparing','delivering','complete','cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
