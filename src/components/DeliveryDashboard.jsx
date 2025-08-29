import React, { useState } from 'react'
import './DeliveryDashboard.css'
import { Link } from 'react-router-dom'

export default function DeliveryDashboard(){
  const [tab, setTab] = useState('active')

  const deliveries = [
    {
      id:'ODR001', title:'Organic Tomatoes', qty:'10 kg', price:'₹150', status:'Assigned', statusTone:'blue',
      pickup:{ name:'John Farmer', addr:'Green Valley Farm, Rural Road 123, Village ABC', phone:'+1234567890' },
      drop:{ name:'Sarah Buyer', addr:'45C City Street, Apartment 28, Downtown', phone:'+1234567891' },
      distance:'25 km', eta:'02:00 PM', note:'Handle with care, fragile items',
      assigned:'1/18/2024 08:00 AM'
    },
    {
      id:'ODR002', title:'Basmati Rice', qty:'5 kg', price:'₹120', status:'Picked Up', statusTone:'orange',
      pickup:{ name:'John Farmer', addr:'Green Valley Farm, Rural Road 123, Village ABC', phone:'+1234567890' },
      drop:{ name:'Sarah Buyer', addr:'45C City Street, Apartment 28, Downtown', phone:'+1234567891' },
      distance:'20 km', eta:'04:00 PM', note:'',
      assigned:'1/18/2024 09:00 AM', picked:'1/18/2024 10:30 AM'
    }
  ]

  // Completed deliveries for History
  const history = [
    {
      id:'ODR003', title:'Fresh Mangoes', qty:'6 kg', price:'₹180', status:'Delivered',
      distance:'30 km', delivered:'1/19/2024', from:'John Farmer', to:'Sarah Buyer'
    }
  ]

  // Earnings tab demo data
  const weeklyEarnings = [
    { date: 'Jan 15', amount: 500 },
    { date: 'Jan 16', amount: 750 },
    { date: 'Jan 17', amount: 620 },
    { date: 'Jan 18', amount: 900 },
    { date: 'Jan 19', amount: 1000 },
    { date: 'Jan 20', amount: 520 },
    { date: 'Jan 21', amount: 260 }
  ]

  const dailyDeliveries = [
    { date: 'Jan 15', count: 4 },
    { date: 'Jan 16', count: 3 },
    { date: 'Jan 17', count: 6 },
    { date: 'Jan 18', count: 5 },
    { date: 'Jan 19', count: 7 },
    { date: 'Jan 20', count: 4 },
    { date: 'Jan 21', count: 2 }
  ]

  const maxEarning = Math.max(...weeklyEarnings.map(e => e.amount)) || 1
  const maxDeliveries = Math.max(...dailyDeliveries.map(d => d.count)) || 1

  return (
    <div className="dd-wrap">
      <header className="dd-topbar">
        <div className="brand__logo">FC</div>
        <span className="brand__name">FarmConnect</span>
        <div className="dd-top-meta">
          <span>Truck - ABC123</span>
          <span>Mike Delivery</span>
          <span className="badge badge--gray">Middlename</span>
          <Link to="/"><button className="dd-link">Logout</button></Link>
        </div>
      </header>

      <main className="dd-main">
        <h1 className="dd-title">Delivery Dashboard</h1>

        <section className="dd-stats">
          <div className="dd-stat">
            <div className="dd-stat__label">Active Deliveries</div>
            <div className="dd-stat__value">3</div>
            <div className="dd-stat__muted">Pending completion</div>
          </div>
          <div className="dd-stat">
            <div className="dd-stat__label">Today's Earnings</div>
            <div className="dd-stat__value">₹260</div>
            <div className="dd-stat__muted">From deliveries</div>
          </div>
          <div className="dd-stat">
            <div className="dd-stat__label">Distance Covered</div>
            <div className="dd-stat__value">630 km</div>
            <div className="dd-stat__muted">This week</div>
          </div>
          <div className="dd-stat">
            <div className="dd-stat__label">Completed</div>
            <div className="dd-stat__value">1</div>
            <div className="dd-stat__muted">Total deliveries</div>
          </div>
        </section>

        <div className="dd-tabs">
          <button className={`dd-tab ${tab==='active'?'dd-tab--active':''}`} onClick={()=>setTab('active')}>Active Deliveries</button>
          <button className={`dd-tab ${tab==='history'?'dd-tab--active':''}`} onClick={()=>setTab('history')}>History</button>
          <button className={`dd-tab ${tab==='earnings'?'dd-tab--active':''}`} onClick={()=>setTab('earnings')}>Earnings</button>
        </div>

        {tab==='active' && (
          <section className="dd-section">
            <div className="dd-section__head">
              <h3>Your Active Deliveries</h3>
              <div className="muted">3 pending deliveries</div>
            </div>

            <div className="dd-cards">
              {deliveries.map(d => (
                <article key={d.id} className="dd-card">
                  <div className="dd-card__head">
                    <div>
                      <h4 className="dd-card__title">{d.title}</h4>
                      <div className="muted">Order #{d.id} • {d.qty}</div>
                    </div>
                    <div className="dd-card__meta">
                      <span className={`badge badge--${d.statusTone}`}>{d.status}</span>
                      <div className="dd-price">{d.price}</div>
                    </div>
                  </div>

                  <ul className="dd-steps">
                    <li className="dd-step">
                      <div className="dd-step__dot dd-step__dot--green" />
                      <div className="dd-step__content">
                        <div className="dd-step__title">Pickup from {d.pickup.name}</div>
                        <div className="dd-step__text">{d.pickup.addr}</div>
                        <div className="dd-step__text">{d.pickup.phone}</div>
                      </div>
                    </li>
                    <li className="dd-step">
                      <div className="dd-step__dot dd-step__dot--blue" />
                      <div className="dd-step__content">
                        <div className="dd-step__title">Deliver to {d.drop.name}</div>
                        <div className="dd-step__text">{d.drop.addr}</div>
                        <div className="dd-step__text">{d.drop.phone}</div>
                      </div>
                    </li>
                  </ul>

                  <div className="dd-row">
                    <div>Distance: <strong>{d.distance}</strong></div>
                    <div>Est. Delivery: <strong>{d.eta}</strong></div>
                  </div>

                  {d.note && (
                    <div className="dd-note">{d.note}</div>
                  )}

                  <div className="dd-actions">
                    <button className="dd-btn dd-btn--ghost">Mark as Picked Up</button>
                    <button className="dd-btn dd-btn--primary">Start Delivery</button>
                  </div>

                  <div className="dd-times muted">
                    <div>Assigned: <strong>{d.assigned}</strong></div>
                    {d.picked && <div>Picked up: <strong>{d.picked}</strong></div>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab==='history' && (
          <section className="dd-section dd-history">
            <div className="dd-section__head">
              <h3>Delivery History</h3>
              <div className="muted">Your completed deliveries and earnings</div>
            </div>

            <div className="dd-hlist">
              {history.map(h => (
                <article key={h.id} className="dd-hcard">
                  <div className="dd-hcard__left">
                    <h4 className="dd-card__title">{h.title}</h4>
                    <div className="muted">Order #{h.id} • {h.qty}</div>
                    <div className="dd-hrow">
                      <div className="dd-hmeta">Distance: <strong>{h.distance}</strong></div>
                      <div className="dd-hmeta">Earnings: <strong>{h.price}</strong></div>
                    </div>
                    <div className="muted">From: {h.from} • To: {h.to}</div>
                  </div>

                  <div className="dd-hcard__right">
                    <span className="badge badge--success">Delivered</span>
                    <div className="dd-hprice">{h.price}</div>
                    <div className="muted small">Delivered: {h.delivered}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab==='earnings' && (
          <>
            <section className="dd-section">
              <div className="dd-charts">
                <div className="dd-panel">
                  <div className="dd-panel__head">
                    <div>
                      <h3>Weekly Earnings</h3>
                      <div className="muted">Your earnings over the past week</div>
                    </div>
                  </div>
                  <div className="dd-dotchart">
                    {weeklyEarnings.map((e, idx) => {
                      const left = (idx/(weeklyEarnings.length-1))*100
                      const bottom = (e.amount/maxEarning)*100
                      return (
                        <div key={e.date} className="dd-dot" style={{ left: `${left}%`, bottom: `${bottom}%` }} title={`${e.date}: ₹${e.amount}`} />
                      )
                    })}
                    <div className="dd-axis">
                      {weeklyEarnings.map((e, idx) => (
                        <span key={e.date} style={{ left: `${(idx/(weeklyEarnings.length-1))*100}%` }}>{e.date}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="dd-panel">
                  <div className="dd-panel__head">
                    <div>
                      <h3>Daily Deliveries</h3>
                      <div className="muted">Number of deliveries completed each day</div>
                    </div>
                  </div>
                  <div className="dd-barchart">
                    {dailyDeliveries.map(d => (
                      <div key={d.date} className="dd-barwrap">
                        <div className="dd-bar" style={{ height: `${(d.count/maxDeliveries)*100}%` }} title={`${d.date}: ${d.count}`} />
                        <span className="dd-xlabel">{d.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="dd-section dd-summary">
              <div>
                <h4 className="dd-sum__title">Performance Summary</h4>
                <div className="muted">Your delivery performance this week</div>
              </div>
              <div className="dd-sum__grid">
                <div className="dd-sum__item">
                  <div className="dd-sum__label">Total Earnings</div>
                  <div className="dd-sum__value dd-green">₹4030</div>
                </div>
                <div className="dd-sum__item">
                  <div className="dd-sum__label">Total Deliveries</div>
                  <div className="dd-sum__value dd-blue">31</div>
                </div>
                <div className="dd-sum__item">
                  <div className="dd-sum__label">Distance Covered</div>
                  <div className="dd-sum__value dd-purple">630 km</div>
                </div>
                <div className="dd-sum__item">
                  <div className="dd-sum__label">Avg per Delivery</div>
                  <div className="dd-sum__value dd-orange">₹130</div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}
