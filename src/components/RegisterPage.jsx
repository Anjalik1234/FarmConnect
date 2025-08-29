import React, { useState } from 'react'
import './RegisterPage.css'
import { Link, useNavigate } from 'react-router-dom'

const roles = [
  { id: 'farmer', icon: '🧑‍🌾', title: 'Farmer', desc: 'Sell your fresh produce directly to buyers' },
  { id: 'buyer', icon: '🛒', title: 'Buyer', desc: 'Purchase fresh produce directly from farmers' },
  { id: 'delivery', icon: '🚚', title: 'Delivery Partner', desc: 'Earn by delivering products from farmers to buyers' },
  { id: 'admin', icon: '🛡️', title: 'Administrator', desc: 'Manage the platform and oversee operations' },
]

function RegisterPage() {
  const [selectedRole, setSelectedRole] = useState('farmer')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: Replace with real signup API call, then navigate based on role
    if (selectedRole === 'farmer') {
      navigate('/dashboard/farmer')
    } else if (selectedRole === 'admin') {
      navigate('/dashboard/admin')
    } else if (selectedRole === 'buyer') {
      navigate('/marketplace')
    } else if (selectedRole === 'delivery') {
      navigate('/dashboard/delivery')
    }
  }

  return (
    <section className="signup">
      <div className="container">
        <Link to="/" className="back">← Back to Home</Link>

        <div className="brand">
          <div className="brand__logo">FC</div>
          <div className="brand__meta">
            <h1 className="brand__name">FarmConnect</h1>
            <p className="brand__sub">Join our marketplace community</p>
          </div>
        </div>

        <div className="panel">
          <header className="panel__header">
            <h2>Create Your Account</h2>
            <p>Choose your role and fill in your details to get started</p>
          </header>

          <div className="role-grid">
            {roles.map(r => (
              <label key={r.id} className={`role ${selectedRole === r.id ? 'role--active' : ''}`}>
                <input
                  type="radio"
                  name="role"
                  value={r.id}
                  checked={selectedRole === r.id}
                  onChange={() => setSelectedRole(r.id)}
                />
                <span className="role__icon" aria-hidden>{r.icon}</span>
                <div className="role__text">
                  <span className="role__title">{r.title}</span>
                  <span className="role__desc">{r.desc}</span>
                </div>
              </label>
            ))}
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <div className="grid">
              <div className="field">
                <label>Full Name *</label>
                <input type="text" placeholder="Enter your full name" required />
              </div>
              <div className="field">
                <label>Email *</label>
                <input type="email" placeholder="Enter your email" required />
              </div>
              <div className="field">
                <label>Password *</label>
                <input type="password" placeholder="Create a password" required />
              </div>
              <div className="field">
                <label>Confirm Password *</label>
                <input type="password" placeholder="Confirm your password" required />
              </div>
              <div className="field">
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter your phone number" />
              </div>
              <div className="field">
                <label>Address</label>
                <input type="text" placeholder="Enter your address" />
              </div>
            </div>

            <button className="btn btn--block" type="submit">Create Account</button>
          </form>

          <div className="signin">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RegisterPage
