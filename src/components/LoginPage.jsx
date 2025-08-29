import React from 'react'
import { Link } from 'react-router-dom'
import './LoginPage.css'

function LoginPage() {
  return (
    <section className="login">
      <div className="container">
        <Link to="/" className="back">← Back to Home</Link>

        <div className="brand">
          <div className="brand__logo">FC</div>
          <div className="brand__meta">
            <h1 className="brand__name">FarmConnect</h1>
            <p className="brand__sub">Sign in to your account</p>
          </div>
        </div>

        <div className="panel">
          <header className="panel__header">
            <h2>Welcome Back</h2>
            <p>Enter your credentials to access your dashboard</p>
          </header>

          <form className="form" onSubmit={(e)=>e.preventDefault()}>
            <div className="field">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" required />
            </div>
            <div className="field">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" required />
            </div>
            <button className="btn btn--primary btn--block" type="submit">Sign In</button>
          </form>

          <div className="switch">
            Don't have an account? <Link to="/register" className="link">Sign up</Link>
          </div>
        </div>

        <div className="panel panel--muted">
          <header className="panel__header">
            <h3>Demo Accounts</h3>
            <p>Use these accounts to explore different roles</p>
          </header>
          <ul className="demo-list">
            <li><span>farmer@example.com</span><em className="role farmer">Farmer</em></li>
            <li><span>buyer@example.com</span><em className="role buyer">Buyer</em></li>
            <li><span>middleman@example.com</span><em className="role middle">Middleman</em></li>
            <li><span>admin@example.com</span><em className="role admin">Admin</em></li>
          </ul>
          <p className="hint">Password for all demo accounts: <code>password</code></p>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
