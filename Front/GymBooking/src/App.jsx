import { Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import ServiceInfo from './pages/ServiceInfo'
import Services from './pages/Services'
import AdminPanel from './pages/AdminPanel'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'

import {usersTabs, servicesTabs, bookingTabs, tagsTabs} from "./data/adminMenusData";
import 'antd/dist/reset.css';
import { Tabs } from 'antd';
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

        <Route path="/admin" element={    
          <AdminPanel title="Dashboard">
            <Tabs defaultActiveKey="1" items={servicesTabs} />
          </AdminPanel>} 
        />
        <Route path="/admin/dashboard" element={          
          <AdminPanel title="Dashboard">
            <Tabs defaultActiveKey="1" items={servicesTabs} />
          </AdminPanel>}  
        />
        <Route path="/admin/servicios" element={
          <AdminPanel title="Servicios">
            <Tabs defaultActiveKey="1" items={servicesTabs} />
          </AdminPanel>}   
        />
        <Route path="/admin/reservas" element={          
          <AdminPanel title="Reservas">
            <Tabs defaultActiveKey="1" items={bookingTabs} />
          </AdminPanel>}  
        />
        <Route path="/admin/usuarios" element={          
          <AdminPanel title="Usuarios">
            <Tabs defaultActiveKey="1" items={usersTabs} />
          </AdminPanel>}  
        />
        <Route path="/admin/tags" element={          
          <AdminPanel title="Tags">
            <Tabs defaultActiveKey="1" items={tagsTabs} />
          </AdminPanel>}  
        />
      </Routes>
      <Footer />
    </>
  )
}

export default App