import { HomeIcon, CalendarIcon, UsersIcon, DoorOpen } from "lucide-react";

import { menu, footerMenu, itemsUsers } from "../data/tabAdminData";
import { Tabs } from 'antd';
import { Tooltip } from 'antd';
import { SettingOutlined, LogoutOutlined } from '@ant-design/icons';
import SideNav from '../components/SideNav';
import UserAvatar from '../components/UserAvatar';
import './adminpanel.scss';




function AdminPanel() {
  return (
    <div className="admin-panel">

       <SideNav
        logo={<HomeIcon size={27} strokeWidth={2.25}/>}
        menuItems={menu}
        menuFooterItems={footerMenu}
        />
      <div className="admin-panel-content">
        <div className="dep-row admin-panel-user-row">
          <UserAvatar
            title="María García"
            subtitle="Diseñadora UX"
            size={50}
          />
          <div className="user-row-options">
            <Tooltip title={"Ajustes"} placement="bottom">
              <SettingOutlined />
            </Tooltip>
            <Tooltip title={"Cerrar Sesion"} placement="bottom">
              <LogoutOutlined />
            </Tooltip>
          </div>
        </div>

        <div className="dep-row">
          <h2>Usuarios</h2>  
        </div>

        <Tabs defaultActiveKey="1" items={itemsUsers} />
      </div>
    </div>
  );
}

export default AdminPanel;
