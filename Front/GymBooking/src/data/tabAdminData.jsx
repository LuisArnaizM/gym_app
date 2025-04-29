import { Gauge, CalendarIcon, UsersIcon, LogOut ,Dumbbell, Tags  } from "lucide-react";
import DateRangeFilter from '../components/DateRangeFilter';
import NameSearchFilter from '../components/NameSearchFilter';
import { Flex } from "antd";

export const menu = [
    { label: "Dashboard", icon: <Gauge size={20} />, onClick: () => console.log("Dashboard") },
    { label: "Servicios", icon: <Dumbbell size={20} />, onClick: () => console.log("Servicios") },
    { label: "Reservas", icon: <CalendarIcon size={20} />, onClick: () => console.log("Reservas") },
    { label: "Usuarios", icon: <UsersIcon size={20} />, onClick: () => console.log("Usuarios") },
    { label: "Tags", icon: <Tags size={20} />, onClick: () => console.log("Tags") },
  ];

export const footerMenu = [
    { label: "Exit", icon: <LogOut  size={20} />, onClick: () => console.log("Exit") },
  ];

export const itemsUsers = [
    {
      key: '1',
      label: 'Lista',
      children:<div>
        <div style={{display:"flex", justifyContent:"end",alignItems:"end", gap:"0.5rem",marginBottom:"1rem"}}>
          {/* <DateRangeFilter/> */}
          <NameSearchFilter/>
        </div>
        <p>Lista de Usuarios</p>
      </div>,
    },
    {
      key: '2',
      label: 'Crear',
      children: 'Content of Tab Pane 2',
    },
    
  ];