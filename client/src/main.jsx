import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Apply from './pages/Apply'
import Admin from './pages/Admin'
import About from './pages/About'
import Impact from './pages/Impact'

import './styles.css'

function App(){
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="brand">
          <img src="/bps_logo.png" alt="Basti Ki Pathshala" />
          <h1>Basti Ki Pathshala</h1>
        </div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/impact">Our Impact</Link>
          <Link to="/apply" className="cta">Register</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </header>
      <Routes>
  <Route path="/" element={<Home/>} />
  <Route path="/about" element={<About/>} />
  <Route path="/impact" element={<Impact/>} />
  <Route path="/apply" element={<Apply/>} />
  <Route path="/admin" element={<Admin/>} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
