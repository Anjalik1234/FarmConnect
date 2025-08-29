import './App.css'
import { Routes, Route } from 'react-router-dom'
import LandingHero from './components/LandingHero.jsx'
import RegisterPage from './components/RegisterPage.jsx'
import LoginPage from './components/LoginPage.jsx'
import FarmerDashboard from './components/FarmerDashboard.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import Marketplace from './components/Marketplace.jsx'
import DeliveryDashboard from './components/DeliveryDashboard.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingHero />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard/farmer" element={<FarmerDashboard />} />
      <Route path="/dashboard/admin" element={<AdminDashboard />} />
      <Route path="/dashboard/delivery" element={<DeliveryDashboard />} />
      <Route path="/marketplace" element={<Marketplace />} />
    </Routes>
  )
}

export default App
