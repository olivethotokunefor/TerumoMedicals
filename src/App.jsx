import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './Header/Header'
import Home from './components/Home'
import Solutions from './components/Solutions'
import Contact from './components/Contact'
import './App.css'
import Footer from './components/Footer'
import Admin from './components/Admin'

const App = () => {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>\<Footer />
      </div>
    </Router>
  )
}

export default App