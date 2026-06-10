import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { dashboardService } from '../../services/api'
import styles from './Dash.module.css'

const FALLBACK_STATS = {
  revenue: 4280, orders: 84, reservations: 23, avg_order: 51,
  revenue_change: 18, orders_change: 12,
}
const FALLBACK_REVENUE = [
  { day:'Mon', revenue:2800 }, { day:'Tue', revenue:3200 }, { day:'Wed', revenue:2600 },
  { day:'Thu', revenue:4280 }, { day:'Fri', revenue:3900 }, { day:'Sat', revenue:5100 }, { day:'Sun', revenue:4600 },
]
const FALLBACK_RESERVATIONS = [
  { id:1, name:'James & Sarah Wilson', time:'7:00 PM', guests:4, occasion:'Anniversary', status:'confirmed' },
  { id:2, name:'Chen Group',           time:'8:30 PM', guests:8, occasion:'Business',    status:'confirmed' },
  { id:3, name:'Maria Rodriguez',      time:'6:00 PM', guests:2, occasion:'Casual',      status:'pending'   },
  { id:4, name:'Omar Al-Farsi',        time:'9:00 PM', guests:6, occasion:'Birthday',    status:'confirmed' },
]
const FALLBACK_ORDERS = [
  { id:'#1042', customer:'Alex Turner',  items:'Wagyu Tenderloin, Dessert', type:'Dine-in',  amount:86,  status:'complete'  },
  { id:'#1041', customer:'Priya Sharma', items:'Lobster, Truffle Pasta',   type:'Dine-in',  amount:124, status:'complete'  },
  { id:'#1040', customer:'Mike Johnson', items:'Smash Burger, Fries',      type:'Delivery', amount:46,  status:'preparing' },
  { id:'#1039', customer:'Emma Clarke',  items:'Sushi Box',                type:'Delivery', amount:58,  status:'delivering'},
  { id:'#1038', customer:'David Lee',    items:'Pasta, Salad',             type:'Takeaway', amount:42,  status:'cancelled' },
]

export default function DashOverview() {
  const [stats, setStats]   = useState(FALLBACK_STATS)
  const [revenue, setRevenue] = useState(FALLBACK_REVENUE)

  useEffect(() => {
    dashboardService.stats().then(r => setStats(r.data)).catch(() => {})
    dashboardService.revenue().then(r => setRevenue(r.data)).catch(() => {})
  }, [])

  const today = new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Good evening 👋</h2>
          <p className={styles.pageSubtitle}>{today} · Here's what's happening today</p>
        </div>
      </div>

      {/* Metric cards */}
      <div className={styles.metricsGrid}>
        {[
          { label:"Today's Revenue", value:`$${stats.revenue?.toLocaleString()}`, change:`↑ ${stats.revenue_change}% vs yesterday`, up:true },
          { label:'Orders Today',    value:stats.orders,                           change:`↑ ${stats.orders_change}% vs yesterday`,  up:true },
          { label:'Reservations',    value:stats.reservations,                     change:'↑ 5 new today', up:true },
          { label:'Avg Order Value', value:`$${stats.avg_order}`,                  change:'↓ 2% vs yesterday', up:false },
        ].map(m => (
          <div key={m.label} className={styles.metricCard}>
            <div className={styles.metricLabel}>{m.label}</div>
            <div className={styles.metricValue}>{m.value}</div>
            <div className={`${styles.metricChange} ${m.up ? styles.up : styles.down}`}>{m.change}</div>
          </div>
        ))}
      </div>

      <div className={styles.dashGrid}>
        {/* Revenue chart */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Weekly Revenue</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenue} margin={{ top:4, right:4, bottom:4, left:-10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="day" tick={{ fontSize:12, fill:'#888' }} />
              <YAxis tick={{ fontSize:11, fill:'#888' }} />
              <Tooltip formatter={v => [`$${v}`, 'Revenue']} contentStyle={{ borderRadius:8, border:'1px solid rgba(0,0,0,0.08)', fontSize:13 }} />
              <Bar dataKey="revenue" fill="#C9A84C" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Today's reservations */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Today's Reservations</div>
          <div className={styles.resList}>
            {FALLBACK_RESERVATIONS.map(r => (
              <div key={r.id} className={styles.resRow}>
                <div>
                  <div className={styles.resName}>{r.name}</div>
                  <div className={styles.resTime}>{r.time} · {r.guests} guests · {r.occasion}</div>
                </div>
                <span className={`status-pill status-${r.status}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent orders table */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>Recent Orders</div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th><th>Customer</th><th>Items</th><th>Type</th><th>Amount</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {FALLBACK_ORDERS.map(o => (
                <tr key={o.id}>
                  <td className={styles.orderId}>{o.id}</td>
                  <td>{o.customer}</td>
                  <td className={styles.muted}>{o.items}</td>
                  <td>{o.type}</td>
                  <td><strong>${o.amount}</strong></td>
                  <td><span className={`status-pill status-${o.status}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
