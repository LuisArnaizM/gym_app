import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from 'react-router-dom';
import UserAvatar from './UserAvatar';
import { Dumbbell, Menu } from 'lucide-react';
import { isAuthenticated, getUserLoggedData } from "../manager/UserController";
import '../styles/Components/Navbar.scss';

export const Navbar = () => {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (isAuthenticated()) {
      const userData = getUserLoggedData();
      setUser(userData);
    }
  }, []);

  // Cierra el menú si se hace clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <nav className="navbar">
      <div className="container">
        <NavLink to="/" className="logo">
          <Dumbbell size={30} strokeWidth={2.5} />
          <span>GYM MASTER</span>
        </NavLink>

        <ul className="nav-links desktop-only">
          <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active-link' : undefined}>Inicio</NavLink></li>
          <li><NavLink to="/servicios" className={({ isActive }) => isActive ? 'active-link' : undefined}>Servicios</NavLink></li>
          <li><NavLink to="/nosotros" className={({ isActive }) => isActive ? 'active-link' : undefined}>Sobre Nosotros</NavLink></li>
        </ul>

        <button
          className={`menu-toggle ${menuOpen ? 'rotated' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          ref={buttonRef}
          aria-label="Toggle menu"
        >
          <Menu size={28} />
        </button>

        {/* Desktop login/user */}
        <div className="nav-user desktop-only">
          {isAuthenticated() ? (
            <Link to="/admin/profile" className="user-avatar-container">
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

      {/* Menú móvil */}
      {menuOpen && (
        <div className="search-bar open" ref={menuRef}>
          <ul className="nav-links">
            <li><NavLink to="/" end onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active-link' : undefined}>Inicio</NavLink></li>
            <li><NavLink to="/servicios" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active-link' : undefined}>Servicios</NavLink></li>
            <li><NavLink to="/nosotros" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active-link' : undefined}>Sobre Nosotros</NavLink></li>
          </ul>

          <div className="nav-user mobile-only">
            {isAuthenticated() ? (
              <Link to="/admin/profile" className="user-avatar-container">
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
      )}
    </nav>
  );
};

export default Navbar;
