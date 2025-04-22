import React from 'react'
import { NavLink, Link } from 'react-router-dom';
import '../styles/Components/Navbar.scss';

export const Navbar = () => {
  return (

    <>
      <nav className="navbar">
        <div className="container">
          <NavLink to="/" className="logo">
            LOGO
          </NavLink>
          
          <div className="search-bar">
          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'active-link' : undefined}>
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink to="/servicios" className={({ isActive }) => isActive ? 'active-link' : undefined}>
                Servicios
              </NavLink>
            </li>
            <li>
              <NavLink to="/nosotros" className={({ isActive }) => isActive ? 'active-link' : undefined}>
                Sobre Nosotros
              </NavLink>
            </li>
          </ul>
          <Link to="/login">
            <button className="login-btn">Inicia Sesión</button>
          </Link>
          </div>
        </div>
        

      </nav>
      
    </>
  )
}

export default Navbar