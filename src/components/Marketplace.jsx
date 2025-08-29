import React, { useMemo, useState } from 'react'
import './Marketplace.css'
import { Link } from 'react-router-dom'

const CATEGORIES = ['All Categories','Vegetables','Grains','Fruits']

const PRODUCTS = [
  { id:1, title:'Organic Tomatoes', price:80, unit:'per kg', tag:'Vegetables', farmer:'John Farmer', farm:'Green Valley Farm', stock:'50 kg', desc:'Fresh organic tomatoes grown without pesticides', img:'https://picsum.photos/seed/tomato/320/180' },
  { id:2, title:'Basmati Rice', price:120, unit:'per kg', tag:'Grains', farmer:'John Farmer', farm:'Green Valley Farm', stock:'100 kg', desc:'Premium quality basmati rice', img:'https://picsum.photos/seed/rice/320/180' },
  { id:3, title:'Fresh Mangoes', price:150, unit:'per kg', tag:'Fruits', farmer:'John Farmer', farm:'Green Valley Farm', stock:'30 kg', desc:'Sweet and juicy mangoes', img:'https://picsum.photos/seed/mango/320/180' },
]

export default function Marketplace(){
  const [tab, setTab] = useState('market')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All Categories')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [qty, setQty] = useState({})

  const filtered = useMemo(()=>{
    return PRODUCTS.filter(p=>{
      const okQ = `${p.title} ${p.farmer} ${p.farm}`.toLowerCase().includes(q.toLowerCase())
      const okC = cat==='All Categories' || p.tag===cat
      const okMin = min==='' || p.price >= Number(min)
      const okMax = max==='' || p.price <= Number(max)
      return okQ && okC && okMin && okMax
    })
  },[q,cat,min,max])

  return (
    <div className="market">
      <header className="fdash__top">
        <div className="brand">
          <div className="brand__logo">FC</div>
          <span className="brand__name">FarmConnect</span>
        </div>
        <nav className="topnav">
          <Link to="/cart" className="link">Cart</Link>
          <span className="muted">Sarah Buyer</span>
          <span className="tag tag--blue">Buyer</span>
          <Link to="/" className="link">Logout</Link>
        </nav>
      </header>

      <main className="container">
        <div className="searchbar">
          <input className="searchbar__input" placeholder="Marketplace" value={q} onChange={e=>setQ(e.target.value)} />
        </div>

        <h2 className="page__title">Fresh Produce Marketplace</h2>

        <div className="tabs tabs--ghost">
          <button className={`tab ${tab==='market'?'tab--active':''}`} onClick={()=>setTab('market')}>Marketplace</button>
          <button className={`tab ${tab==='orders'?'tab--active':''}`} onClick={()=>setTab('orders')}>My Orders</button>
        </div>

        {tab==='market' && (
          <section className="mgrid">
            <aside className="filters">
              <h4 className="filters__title">Filters</h4>

              <label className="filters__label">Search Products</label>
              <input className="input" placeholder="Search by product name or farmer..." value={q} onChange={e=>setQ(e.target.value)} />

              <label className="filters__label">Category</label>
              <select className="select" value={cat} onChange={e=>setCat(e.target.value)}>
                {CATEGORIES.map(c=> <option key={c} value={c}>{c}</option>)}
              </select>

              <label className="filters__label">Price Range (₹)</label>
              <div className="filters__row">
                <input className="input" placeholder="Min" value={min} onChange={e=>setMin(e.target.value)} />
                <input className="input" placeholder="Max" value={max} onChange={e=>setMax(e.target.value)} />
              </div>
              <button className="btn btn--block" onClick={()=>{}}>Apply Price Filter</button>
              <button className="link muted" onClick={()=>{ setMin(''); setMax(''); setCat('All Categories'); setQ(''); }}>✕ Clear All Filters</button>
            </aside>

            <section className="plist">
              <div className="plist__meta muted">{filtered.length} products available</div>
              <div className="cards">
                {filtered.map(p=> (
                  <article key={p.id} className="card">
                    <header className="card__head">
                      <h3 className="card__title">{p.title}</h3>
                      <div className="card__price">₹{p.price}<span className="muted"> {p.unit}</span></div>
                    </header>
                    <div className="card__tag"><span className="badge badge--green">{p.tag}</span></div>
                    <img className="card__img" src={p.img} alt="" />
                    <ul className="card__meta">
                      <li>👨‍🌾 Farmer: <strong>{p.farmer}</strong></li>
                      <li>🏡 {p.farm}</li>
                      <li>✅ Available: <strong>{p.stock}</strong></li>
                    </ul>
                    <p className="muted">{p.desc}</p>
                    <div className="card__actions">
                      <div className="qtyrow">
                        <label>Quantity:</label>
                        <input className="qty" type="number" min="1" value={qty[p.id]||1} onChange={e=>setQty({...qty, [p.id]: e.target.value})} />
                      </div>
                      <button className="btn btn--primary btn--block">Add to Cart – ₹{(qty[p.id]||1)*p.price}</button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </section>
        )}

        {tab==='orders' && (
          <section className="panel">
            <header style={{marginBottom:10}}>
              <h3 className="orders__title">Your Orders</h3>
              <p className="orders__sub muted">Track your orders and delivery status</p>
            </header>

            <div className="orders">
              {[ 
                { id:1, title:'Organic Tomatoes', qty:10, total:800, date:'1/20/2024', status:'Confirmed', statusTone:'purple', progress:0.5, eta:'1/22/2024', partner:'Mike Delivery' },
                { id:2, title:'Basmati Rice', qty:5, total:600, date:'1/19/2024', status:'Out for Delivery', statusTone:'orange', progress:0.75, eta:'1/21/2024', partner:'Mike Delivery' },
                { id:3, title:'Fresh Mangoes', qty:8, total:1200, date:'1/21/2024', status:'Pending Confirmation', statusTone:'yellow', progress:0.25, eta:'1/21/2024', partner:'--' },
              ].map(o=> {
                const pct = Math.round(o.progress*100)
                const stageIdx = o.progress < 0.25 ? 0 : o.progress < 0.5 ? 1 : o.progress < 0.75 ? 2 : 3
                return (
                <article key={o.id} className="order">
                  <div className="order__head">
                    <div>
                      <h4 className="order__title">{o.title}</h4>
                      <div className="order__meta muted">Quantity: <strong>{o.qty}</strong> • Total: <strong>₹{o.total}</strong></div>
                      <div className="order__meta muted">Order Date: {o.date}</div>
                    </div>
                    <div className="order__status"><span className={`badge badge--${o.statusTone}`}>{o.status}</span></div>
                  </div>

                  <div className="order__section">
                    <div className="order__label">Order Progress</div>
                    <div className="progresswrap">
                      <div className="progress">
                        <div className="progress__fill" style={{width: `${pct}%`}} />
                      </div>
                      <div className="progress__pct">{pct}%</div>
                    </div>
                    <div className="progress__stages">
                      <span className={`stage ${stageIdx>=0?'stage--active':''}`}>Pending</span>
                      <span className={`stage ${stageIdx>=1?'stage--active':''}`}>Confirmed</span>
                      <span className={`stage ${stageIdx>=2?'stage--active':''}`}>Out for Delivery</span>
                      <span className={`stage ${stageIdx>=3?'stage--active':''}`}>Delivered</span>
                    </div>
                  </div>

                  <div className="order__foot">
                    <div className="muted">Expected Delivery: <strong>{o.eta}</strong></div>
                    <div className="muted">Delivery Partner: <strong>{o.partner}</strong></div>
                  </div>
                </article>
              )})}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
