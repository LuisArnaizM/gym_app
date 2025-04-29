import React, { useState } from "react";
import { Tooltip } from 'antd';

import '../styles/Components/SideNav.scss'

const SideNav = ({ logo, menuItems, menuFooterItems }) => {
  const [activeIndex, setActiveIndex] = useState(null); 

  const handleItemClick = (index, onClick) => {
    setActiveIndex(index); 
    if (onClick) onClick(); 
  };

  return (
    <aside className="sidebar">
      {/* Logo arriba */}
      <div className="sidebar__logo">
        {logo ? logo : <h1>Gym Admin</h1>}
      </div>

      {/* Menú principal */}
      <nav className="sidebar__menu">
        <ul>
          {menuItems?.map((item, index) => (
          <li key={index}>
            <Tooltip title={item.label} placement="right">
              <button
                onClick={() => handleItemClick(index, item.onClick)}
                className={`sidebar__menu-item ${activeIndex === index ? "nav_active" : ""}`}
              >
                {item.icon && <span className="sidebar__icon">{item.icon}</span>}
              </button>
            </Tooltip>
          </li>
        ))}
        </ul>
      </nav>

      {/* Extra contenido y logout abajo */}
      <div className="sidebar__footer">
      <ul>
        {menuFooterItems?.map((item, index) => (
          <li key={index}>
            <Tooltip title={item.label} placement="right">
              <button
                onClick={() => handleItemClick(index, item.onClick)}
                className="sidebar__menu-item"
              >
                {item.icon && <span className="sidebar__icon">{item.icon}</span>}
              </button>
            </Tooltip>
          </li>
        ))}
        </ul>
      </div>
    </aside>
  );
};

export default SideNav;
