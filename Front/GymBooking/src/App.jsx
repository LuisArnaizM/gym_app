import { Route, Routes } from 'react-router-dom'


import Navbar from './components/Navbar'
import Footer from './components/Footer'

import ServiceInfo from './pages/ServiceInfo'
import Services from './pages/Services'
import AdminPanel from './pages/AdminPanel'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'

import 'antd/dist/reset.css';
import './styles/Global.scss'
import './styles/Variables.scss'
import './styles/Layouts.scss'

function App() {

  return (
    <>
       <Navbar />
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/servicios/:id" element={<ServiceInfo />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App