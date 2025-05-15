import { Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import TabsRenderer from './components/TabsRenderer';
import UserProfile from './components/UserProfile';

import ServiceInfo from './pages/ServiceInfo'
import Services from './pages/Services'
import AdminPanel from './pages/AdminPanel'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NotFound404 from './pages/NotFound404'

import 'antd/dist/reset.css';
import { Tabs } from 'antd';
import './styles/Global.scss'
import './styles/Variables.scss'
import './styles/Layouts.scss'

function App() {
  const userData = JSON.parse(localStorage.getItem('userData'));
  const isAdmin = userData?.role === 'Admin';

  const adminRoutes = (
    <>
      <Route path="/admin/dashboard" element={
        <AdminPanel title="Dashboard" key={location.pathname}>
          <Dashboard />
        </AdminPanel>
      } />
      <Route path="/admin/servicios" element={
        <AdminPanel title="Servicios" key={location.pathname}>
          <TabsRenderer tableId="SERVICES" />
        </AdminPanel>
      } />
      <Route path="/admin/reservas" element={
        <AdminPanel title="Reservas" key={location.pathname}>
          <TabsRenderer tableId="APPOINTMENTS" />
        </AdminPanel>
      } />
      <Route path="/admin/usuarios" element={
        <AdminPanel title="Usuarios" key={location.pathname}>
          <TabsRenderer tableId="USERS" />
        </AdminPanel>
      } />
    </>
  );

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/servicios/:id" element={<ServiceInfo />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin/profile" element={
          <AdminPanel title="Datos Usuario" key={location.pathname}>
            <UserProfile />
          </AdminPanel>
        } />

        {isAdmin && adminRoutes}

        <Route path="*" element={<NotFound404 />} />
      </Routes>
      <Footer />
    </>
  );
}


export default App