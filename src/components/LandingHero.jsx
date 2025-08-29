import React from 'react'
import { Link } from 'react-router-dom'
import './LandingHero.css'

function LandingHero() {
  return (
    <section className="hero">
      <div className="hero__nav container">
        <div className="brand">
          <div className="brand__logo">FC</div>
          <span className="brand__name" style={{marginLeft:10}}>FarmConnect</span>
        </div>
        <nav className="nav">
          <Link to="/login" className="nav__link">Login</Link>
          <Link to="/register" className="btn btn--dark">Get Started</Link>
        </nav>
      </div>

      <div className="hero__content container">
        <h1 className="hero__title">
          Connecting Farmers and Buyers,
          <br />
          <span className="accent"> Simplifying Delivery</span>
        </h1>
        <p className="hero__subtitle">
          A transparent digital marketplace that empowers farmers, serves buyers, and creates
          opportunities for delivery partners.
        </p>
        <Link to="/register" className="btn btn--primary">Join FarmConnect</Link>
      </div>

      <div className="how-it-works container">
        <h2 className="section__title">How It Works</h2>
        <div className="cards">
          <div className="card">
            <div className="card__icon card__icon--green" aria-hidden="true">🧺</div>
            <h3 className="card__title">Farmers Upload Products</h3>
            <p className="card__text">Farmers list their fresh produce with transparent pricing and availability.</p>
          </div>
          <div className="card">
            <div className="card__icon card__icon--blue" aria-hidden="true">🛒</div>
            <h3 className="card__title">Buyers Place Orders</h3>
            <p className="card__text">Buyers browse and purchase directly from farmers at fair prices.</p>
          </div>
          <div className="card">
            <div className="card__icon card__icon--orange" aria-hidden="true">🚚</div>
            <h3 className="card__title">Middlemen Deliver</h3>
            <p className="card__text">Trusted delivery partners ensure fresh products reach buyers quickly.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingHero
