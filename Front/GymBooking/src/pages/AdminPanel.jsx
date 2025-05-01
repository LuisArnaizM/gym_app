import { HomeIcon } from "lucide-react";
import { Tooltip } from "antd";
import { SettingOutlined, LogoutOutlined } from "@ant-design/icons";

import { menu, footerMenu } from "../data/adminMenusData";
import SideNav from "../components/SideNav";
import UserAvatar from "../components/UserAvatar";
import "../styles/Pages/AdminPanel.scss";

function AdminPanel({ title = "Panel", children }) {
  return (
    <div className="admin-panel">
      <SideNav
        logo={<HomeIcon size={27} strokeWidth={2.25} />}
        menuItems={menu}
        menuFooterItems={footerMenu}
      />

      <div className="admin-panel-content">
        {/* Encabezado del usuario */}
        <div className="dep-row admin-panel-user-row">
          <UserAvatar title="María García" subtitle="Diseñadora UX" size={50} />
          <div className="user-row-options">
            <Tooltip title={"Ajustes"} placement="bottom">
              <SettingOutlined />
            </Tooltip>
            <Tooltip title={"Cerrar Sesión"} placement="bottom">
              <LogoutOutlined />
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
