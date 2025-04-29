import { HomeIcon, CalendarIcon, UsersIcon, DoorOpen } from "lucide-react";
import { Tabs } from 'antd';

import { menu, footerMenu, itemsUsers } from "../data/tabAdminData";
import SideNav from '../components/SideNav';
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
        <Tabs defaultActiveKey="1" items={itemsUsers} />

      </div>
    </div>
  );
}

export default AdminPanel;
