import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HomeIcon } from "lucide-react";
import { Tooltip } from "antd";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons";
import { NavLink, Link } from 'react-router-dom';

import { menu, footerMenu } from "../data/adminMenus";
import SideNav from "../components/SideNav";
import UserAvatar from "../components/UserAvatar";
import AlertManager from '../manager/AlertManager.js';
import { logoutUser, isAuthenticated, getUserLoggedData } from "../manager/UserController";

import "../styles/Pages/AdminPanel.scss";


const AdminPanel = ({ title = "Panel", children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
    } else {
      const userData = getUserLoggedData();
      setUser(userData);

      const isAdmin = userData?.role === 'Admin';
      setMenuItems(isAdmin ? menu : [
        { label: "Mi Perfil", icon: <UserOutlined />, path: '/admin/profile' }
      ]);
    }
  }, []);


  const handleLogOut = () => {
    AlertManager.confirm({
      title: `¿Estás seguro de cerrar sesión?`,
      onOk: async () => {
        logoutUser();
        window.location.href = '/login';
      }
    });
  };

  return (
    <div className="admin-panel">
      <SideNav
        logo={<HomeIcon size={27} strokeWidth={2.25} />}
        menuItems={menuItems}
        menuFooterItems={footerMenu}
        onLogOut={handleLogOut}
      />

      <div className="admin-panel-content">
        {/* Encabezado del usuario */}
        <div className="dep-row admin-panel-user-row">
            <Link
            to={"/admin/profile"}>
              <UserAvatar
                title={user?.name}
                subtitle={user?.email} 
                size={50}
              />
            </Link>
            
          <div className="user-row-options">
            <Tooltip title={"Mi Perfil"} placement="bottom">
              <Link
              to={"/admin/profile"}
              >
                <UserOutlined />
              </Link>
            </Tooltip>
            <Tooltip title={"Cerrar Sesión"} placement="bottom">
              <LogoutOutlined onClick={handleLogOut} />
            </Tooltip>
          </div>
        </div>

        {/* Título dinámico */}
        <div className="dep-row">
          <h2>{title}</h2>
        </div>

        {/* Contenido dinámico */}
        <div className="admin-panel-body">
          {children}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
