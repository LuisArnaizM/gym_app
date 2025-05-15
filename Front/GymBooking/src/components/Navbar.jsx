import { useEffect, useState } from "react";
import { NavLink, Link } from 'react-router-dom';
import UserAvatar from './UserAvatar';
import { isAuthenticated, getUserLoggedData } from "../manager/UserController";
import '../styles/Components/Navbar.scss';

export const Navbar = () => {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      const userData = getUserLoggedData();
      setUser(userData);
    }
  }, []);

  return (
    <nav className="navbar">
      <div className="container">
        <NavLink to="/" className="logo">
          LOGO
        </NavLink>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        {/* MENÚ DE ENLACES */}
        <div className={`search-bar ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active-link' : undefined}>Inicio</NavLink></li>
            <li><NavLink to="/servicios" className={({ isActive }) => isActive ? 'active-link' : undefined}>Servicios</NavLink></li>
            <li><NavLink to="/nosotros" className={({ isActive }) => isActive ? 'active-link' : undefined}>Sobre Nosotros</NavLink></li>
          </ul>
        </div>

        {/* LOGIN o AVATAR (siempre visible a la derecha) */}
        <div className="nav-user">
          {isAuthenticated() ? (
            <Link to="/admin/dashboard">
              <UserAvatar 
                title={user?.name}
                subtitle={user?.email} 
                size={40} />
            </Link>
          ) : (
            <Link to="/login">
              <button className="button button-primary">Inicia Sesión</button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};


export default Navbar;
