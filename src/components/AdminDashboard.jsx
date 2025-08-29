import React, { useMemo, useState } from 'react'
import './FarmerDashboard.css'
import { Link } from 'react-router-dom'
function Stat({ title, value, sub }){
  return (
    <div className="stat">
      <div className="stat__title">{title}</div>
      <div className="stat__value">{value}</div>
      <div className="stat__sub">{sub}</div>
    </div>
  )
}

export default function AdminDashboard(){
  const [tab, setTab] = useState('analytics')
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('all')
  const [status, setStatus] = useState('all')

  const monthly = [
    { label: 'Jul', value: 7200 },
    { label: 'Aug', value: 8100 },
    { label: 'Sep', value: 8500 },
    { label: 'Oct', value: 8600 },
    { label: 'Nov', value: 8700 },
    { label: 'Dec', value: 9500 },
  ]
  const max = Math.max(...monthly.map(d=>d.value))
  const niceStepBase = 1000
  const maxTick = Math.ceil(max / niceStepBase) * niceStepBase

  const growthPoints = [
    { x: 10, y: 70 }, { x: 28, y: 60 }, { x: 46, y: 65 }, { x: 64, y: 55 }, { x: 82, y: 75 }, { x: 92, y: 50 }
  ]

  const users = [
    { name:'John Farmer', email:'farmer@example.com', role:'Farmer', roleTone:'green', status:'Active', statusTone:'green', joined:'1/15/2024', performance:'45 orders • ₹67,500', action:'Suspend' },
    { name:'Sarah Buyer', email:'buyer@example.com', role:'Buyer', roleTone:'blue', status:'Active', statusTone:'green', joined:'1/18/2024', performance:'23 orders', action:'Suspend' },
    { name:'Mike Delivery', email:'middleman@example.com', role:'Delivery Partner', roleTone:'orange', status:'Active', statusTone:'green', joined:'1/10/2024', performance:'156 orders • ₹21,400', action:'Suspend' },
    { name:'Alice Green', email:'alice@example.com', role:'Farmer', roleTone:'green', status:'Pending', statusTone:'yellow', joined:'1/20/2024', performance:'0 orders', action:'Approve' },
    { name:'Bob Transport', email:'bob@example.com', role:'Delivery Partner', roleTone:'orange', status:'Pending', statusTone:'yellow', joined:'1/19/2024', performance:'0', action:'Approve' },
  ]

  const filtered = useMemo(()=> users.filter(u=>{
    const okQ = `${u.name} ${u.email}`.toLowerCase().includes(query.toLowerCase())
    const okR = role==='all' || u.role.toLowerCase().includes(role)
    const okS = status==='all' || u.status.toLowerCase().includes(status)
    return okQ && okR && okS
  }), [users, query, role, status])

  return (
    <div className="fdash">
      <header className="fdash__top">
        <div className="brand">
          <div className="brand__logo">FC</div>
          <span className="brand__name">FarmConnect</span>
        </div>
        <nav className="topnav">
          <span className="muted">Admin User</span>
          <span className="tag tag--blue">Admin</span>
          <Link to="/"><button className="link">Logout</button></Link>
        </nav>
      </header>

      <main className="container">
        <h2 className="page__title">System Overview</h2>

        <div className="stats">
          <Stat title="Total Users" value="1,247" sub="345 farmers • 789 buyers • 113 delivery partners" />
          <Stat title="Total Products" value="2,156" sub="Listed on marketplace" />
          <Stat title="Total Orders" value="8,934" sub="7,821 completed" />
          <Stat title="Total Revenue" value="₹24.6L" sub={<>▲ <strong>+12.5%</strong> this month</>} />
        </div>

        <div className="tabs">
          <button className={`tab ${tab==='analytics'?'tab--active':''}`} onClick={()=>setTab('analytics')}>Analytics</button>
          <button className={`tab ${tab==='users'?'tab--active':''}`} onClick={()=>setTab('users')}>User Management</button>
          <button className={`tab ${tab==='performance'?'tab--active':''}`} onClick={()=>setTab('performance')}>Performance</button>
          <button className={`tab ${tab==='reports'?'tab--active':''}`} onClick={()=>setTab('reports')}>Reports</button>
        </div>

        {tab==='analytics' && (
          <section className="grid">
            <div className="panel">
              <header style={{marginBottom:10}}>
                <h3 className="analytics__title">Platform Growth</h3>
                <p className="muted">User growth and revenue trends over time</p>
              </header>
              <div style={{border:'1px solid var(--border)', borderRadius:12, padding:12, background:'#fff'}}>
                <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{width:'100%', height:220, display:'block'}}>
                  <line x1="4" y1="56" x2="96" y2="56" stroke="#e5e7eb" strokeWidth="0.8" />
                  <line x1="4" y1="4" x2="4" y2="56" stroke="#e5e7eb" strokeWidth="0.8" />
                  {[1,2,3,4].map(i=> (
                    <line key={i} x1="4" y1={56 - i*12} x2="96" y2={56 - i*12} stroke="#e5e7eb" strokeWidth="0.6" />
                  ))}
                  {growthPoints.map((p,idx)=> (
                    <circle key={idx} cx={p.x} cy={p.y} r="2.2" fill="#111827" />
                  ))}
                </svg>
              </div>
            </div>

            <div className="panel">
              <header style={{marginBottom:10}}>
                <h3 className="analytics__title">Monthly Orders</h3>
                <p className="muted">Order volume trends across months</p>
              </header>
              <div className="chart">
                <div className="gridlines">
                  {[1,2,3,4].map(n=> (
                    <span key={n} className="gridline" style={{bottom: `${n*25}%`}} />
                  ))}
                </div>
                {monthly.map((d,i)=> (
                  <div key={i} className="bar">
                    <div className="bar__fill" style={{height: `${Math.round((d.value/maxTick)*100)}%`}} />
                    <div className="bar__label">{d.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {tab==='users' && (
          <section className="panel">
            <header className="utable__head">
              <div>
                <h3 className="orders__title">User Management</h3>
                <p className="orders__sub muted">Manage all platform users and their verification status</p>
              </div>
              <div className="controls">
                <input className="input" placeholder="Search users..." value={query} onChange={e=>setQuery(e.target.value)} />
                <select className="select" value={role} onChange={e=>setRole(e.target.value)}>
                  <option value="all">All Roles</option>
                  <option value="farmer">Farmer</option>
                  <option value="buyer">Buyer</option>
                  <option value="delivery">Delivery Partner</option>
                </select>
                <select className="select" value={status} onChange={e=>setStatus(e.target.value)}>
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </header>

            <div className="utable">
              <div className="urow urow--head">
                <div>User</div>
                <div>Role</div>
                <div>Status</div>
                <div>Join Date</div>
                <div>Performance</div>
                <div>Actions</div>
              </div>
              {filtered.map((u, i)=> (
                <div key={i} className="urow">
                  <div>
                    <div className="u__name">{u.name}</div>
                    <div className="u__email muted">{u.email}</div>
                  </div>
                  <div><span className={`tag tag--${u.roleTone.toLowerCase()}`}>{u.role}</span></div>
                  <div><span className={`badge badge--${u.statusTone}`}>{u.status}</span></div>
                  <div className="muted">{u.joined}</div>
                  <div className="muted">{u.performance}</div>
                  <div><button className="link" style={{color: u.action==='Approve' ? '#16a34a' : '#dc2626'}}>{u.action}</button></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab==='performance' && (
          <section className="grid">
            <div className="panel">
              <header style={{marginBottom:10, display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                <div>
                  <h3 className="analytics__title">🏆 Top Performing Farmers</h3>
                  <p className="muted">Highest revenue generating farmers this month</p>
                </div>
              </header>
              <div className="leader">
                <div className="leader__item">
                  <div className="rank rank--gold">#1</div>
                  <div className="leader__main">
                    <div className="leader__name">John Farmer</div>
                    <div><span className="tag tag--green">Farmer</span></div>
                  </div>
                  <div className="metric metric--green">₹67,500</div>
                </div>
                <div className="leader__item">
                  <div className="rank">#2</div>
                  <div className="leader__main">
                    <div className="leader__name">Green Valley Co‑op</div>
                    <div><span className="tag tag--green">Farmer</span></div>
                  </div>
                  <div className="metric">₹54,200</div>
                </div>
              </div>
            </div>

            <div className="panel">
              <header style={{marginBottom:10, display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                <div>
                  <h3 className="analytics__title">🚚 Top Delivery Partners</h3>
                  <p className="muted">Most active delivery partners this month</p>
                </div>
              </header>
              <div className="leader">
                <div className="leader__item">
                  <div className="rank rank--gold">#1</div>
                  <div className="leader__main">
                    <div className="leader__name">Mike Delivery</div>
                    <div><span className="tag tag--orange">Delivery Partner</span></div>
                  </div>
                  <div className="metric metric--orange">156</div>
                </div>
                <div className="leader__item">
                  <div className="rank">#2</div>
                  <div className="leader__main">
                    <div className="leader__name">Fast transport</div>
                    <div><span className="tag tag--orange">Delivery Partner</span></div>
                  </div>
                  <div className="metric">142</div>
                </div>
              </div>
            </div>
          </section>
        )}

        {tab==='reports' && (
          <section className="grid">
            <div className="panel">
              <header style={{marginBottom:10}}>
                <h3 className="analytics__title">Platform Health</h3>
              </header>
              <ul className="klist">
                <li className="kitem"><span className="klabel">Active Users:</span><span className="kvalue kvalue--ok">3</span></li>
                <li className="kitem"><span className="klabel">Pending Approvals:</span><span className="kvalue kvalue--warn">2</span></li>
                <li className="kitem"><span className="klabel">Success Rate:</span><span className="kvalue kvalue--ok">94.2%</span></li>
              </ul>
            </div>

            <div className="panel">
              <header style={{marginBottom:10}}>
                <h3 className="analytics__title">Financial Summary</h3>
              </header>
              <ul className="klist">
                <li className="kitem"><span className="klabel">Platform Revenue:</span><span className="kvalue">₹245,641</span></li>
                <li className="kitem"><span className="klabel">Farmer Earnings:</span><span className="kvalue">₹1,487,067</span></li>
                <li className="kitem"><span className="klabel">Delivery Earnings:</span><span className="kvalue">₹368,413</span></li>
              </ul>
            </div>

            <div className="panel">
              <header style={{marginBottom:10}}>
                <h3 className="analytics__title">System Metrics</h3>
              </header>
              <ul className="klist">
                <li className="kitem"><span className="klabel">Avg Order Value:</span><span className="kvalue">₹275</span></li>
                <li className="kitem"><span className="klabel">Delivery Success:</span><span className="kvalue kvalue--ok">88%</span></li>
                <li className="kitem"><span className="klabel">User Retention:</span><span className="kvalue kvalue--ok">87.3%</span></li>
              </ul>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
