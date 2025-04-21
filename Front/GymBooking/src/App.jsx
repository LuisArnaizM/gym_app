// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import './styles/Global.scss'
import './styles/Variables.scss'
import './styles/Layouts.scss'

import ServiceInfo from './pages/ServiceInfo'
import Services from './pages/Services'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'

function App() {

  return (
    <>
       <Navbar />
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/servicio" element={<ServiceInfo/>} />
        <Route path="/servicios/:id" element={<ServiceInfo />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App