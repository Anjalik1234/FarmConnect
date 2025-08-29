import React, { useState } from 'react'
import './FarmerDashboard.css'

function Stat({ title, value, sub }) {
  return (
    <div className="stat">
      <div className="stat__title">{title}</div>
      <div className="stat__value">{value}</div>
      <div className="stat__sub">{sub}</div>
    </div>
  )
}

function Tag({ children, tone }) {
  return <span className={`tag ${tone ? `tag--${tone}` : ''}`}>{children}</span>
}

function ProductCard({ name, tags = [], qty, price, note, date }) {
  return (
    <div className="pcard">
      <div className="pcard__head">
        <h4 className="pcard__title">{name}</h4>
        <button className="icon-btn" title="Delete">🗑️</button>
      </div>
      <div className="pcard__tags">
        {tags.map((t,i)=> <Tag key={i} tone={t.tone}>{t.label}</Tag>)}
      </div>
      <div className="pcard__grid">
        <div>
          <div className="muted">Quantity:</div>
          <div>{qty}</div>
        </div>
        <div>
          <div className="muted">Price:</div>
          <div>{price}</div>
        </div>
      </div>
      <p className="pcard__note">{note}</p>
      <div className="pcard__meta muted">{date}</div>
    </div>
  )
}

function OrdersList(){
  return (
    <div className="panel orders">
      <header className="orders__head">
        <h3 className="orders__title">Recent Orders</h3>
        <p className="orders__sub muted">Track your product orders and delivery status</p>
      </header>
      <div className="order">
        <div className="order__main">
          <h4 className="order__product">Organic Tomatoes</h4>
          <div className="order__meta">
            <span>Quantity: 10 • Total: ₹800</span>
            <span>Buyer: <strong>Sarah Buyer</strong></span>
            <span>Delivery by: <strong>Mike Delivery</strong></span>
          </div>
        </div>
        <div className="order__side">
          <span className="muted">Phone: +1234567891</span>
          <span className="muted">Order Date: 1/20/2024</span>
          <span className="badge badge--green">Confirmed</span>
        </div>
      </div>

      <div className="order">
        <div className="order__main">
          <h4 className="order__product">Basmati Rice</h4>
          <div className="order__meta">
            <span>Quantity: 5 • Total: ₹600</span>
            <span>Buyer: <strong>Sarah Buyer</strong></span>
            <span>Delivery by: <strong>Mike Delivery</strong></span>
          </div>
        </div>
        <div className="order__side">
          <span className="muted">Phone: +1234567891</span>
          <span className="muted">Order Date: 1/19/2024</span>
          <span className="badge badge--orange">Out for Delivery</span>
        </div>
      </div>

      <div className="order">
        <div className="order__main">
          <h4 className="order__product">Fresh Mangoes</h4>
          <div className="order__meta">
            <span>Quantity: 8 • Total: ₹1,200</span>
            <span>Buyer: <strong>Sarah Buyer</strong></span>
          </div>
          <div className="order__actions">
            <button className="btn btn--dark">Confirm Order</button>
            <button className="btn btn--ghost">Decline</button>
          </div>
        </div>
        <div className="order__side">
          <span className="muted">Phone: +1234567891</span>
          <span className="muted">Order Date: 2/1/2024</span>
          <span className="badge badge--yellow">Pending</span>
        </div>
      </div>
    </div>
  )
}

function AnalyticsView(){
  const data = [
    { label: 'Jan 15', value: 1800 },
    { label: 'Jan 16', value: 1400 },
    { label: 'Jan 17', value: 2600 },
    { label: 'Jan 18', value: 2000 },
    { label: 'Jan 19', value: 3000 },
    { label: 'Jan 20', value: 3400 },
    { label: 'Jan 21', value: 1900 },
  ]
  const max = Math.max(...data.map(d=>d.value))
  const niceStepBase = 500
  const maxTick = Math.ceil(max / niceStepBase) * niceStepBase
  const step = Math.max(niceStepBase, Math.ceil(maxTick/4/ niceStepBase) * niceStepBase)
  const ticks = Array.from({length:5}, (_,i)=> i*step)

  return (
    <div className="panel analytics">
      <div className="analytics__left">
        <header>
          <h3 className="analytics__title">Weekly Earnings</h3>
          <p className="muted">Your earnings over the past week.</p>
        </header>
        <div className="chartwrap">
          <div className="yaxis">
            {[...ticks].reverse().map((t,i)=> (
              <div key={i} className="yaxis__tick">{t.toLocaleString()}</div>
            ))}
          </div>
          <div className="chart">
            <div className="gridlines">
              {[1,2,3,4].map(n=> (
                <span key={n} className="gridline" style={{bottom: `${n*25}%`}} />
              ))}
            </div>
            {data.map((d,i)=> (
              <div key={i} className="bar">
                <div className="bar__fill" style={{height: `${Math.round((d.value/maxTick)*100)}%`}} />
                <div className="bar__label">{d.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="analytics__right">
        <h4 className="stats__title">Quick Stats</h4>
        <ul className="stats">
          <li><span>Average Order Value:</span><strong> ₹8667</strong></li>
          <li><span>Best Selling Category:</span><strong> Vegetables</strong></li>
          <li><span>Total Orders:</span><strong> 3</strong></li>
        </ul>
      </div>
    </div>
  )
}

export default function FarmerDashboard(){
  const [tab, setTab] = useState('products')
  return (
    <div className="fdash">
      <header className="fdash__top">
        <div className="brand">
          <div className="brand__logo">FC</div>
          <span className="brand__name">FarmConnect</span>
        </div>
        <nav className="topnav">
          <span className="muted">John Farmer</span>
          <span className="tag tag--green">Farmer</span>
          <button className="link">Logout</button>
        </nav>
      </header>

      <main className="container">
        <h2 className="page__title">Dashboard Overview</h2>

        <div className="stats">
          <Stat title="Total Products" value="4" sub="Products listed" />
          <Stat title="Total Earnings" value="₹20,600" sub="This month" />
          <Stat title="Pending Orders" value="1" sub="Awaiting confirmation" />
        </div>

        <div className="tabs">
          <button className={`tab ${tab==='products' ? 'tab--active' : ''}`} onClick={()=>setTab('products')}>Products</button>
          <button className={`tab ${tab==='orders' ? 'tab--active' : ''}`} onClick={()=>setTab('orders')}>Orders</button>
          <button className={`tab ${tab==='analytics' ? 'tab--active' : ''}`} onClick={()=>setTab('analytics')}>Analytics</button>
        </div>

        {tab==='products' && (
          <>
            <div className="panel">
              <button className="btn btn--dark">＋ Add New Product</button>
            </div>
            <section className="grid">
              <ProductCard name="Organic Tomatoes" tags={[{label:'Vegetables', tone:'green'},{label:'Available', tone:'green'}]} qty="50 kg" price="₹80/kg" note="Fresh organic tomatoes grown without pesticides" date="2/1/2024" />
              <ProductCard name="Fresh Spinach" tags={[{label:'Vegetables', tone:'green'},{label:'Out of Stock', tone:'red'}]} qty="0 bunches" price="₹25/bunches" note="Locally grown fresh spinach" date="" />
              <ProductCard name="Basmati Rice" tags={[{label:'Grains', tone:'blue'},{label:'Available', tone:'green'}]} qty="100 kg" price="₹120/kg" note="Premium quality basmati rice" date="" />
              <ProductCard name="Fresh Mangoes" tags={[{label:'Fruits', tone:'orange'},{label:'Available', tone:'green'}]} qty="30 kg" price="₹150/kg" note="Sweet and juicy mangoes" date="" />
            </section>
          </>
        )}

        {tab==='orders' && <OrdersList />}
        {tab==='analytics' && <AnalyticsView />}
      </main>
    </div>
  )
}
