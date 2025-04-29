import { HomeIcon, CalendarIcon, UsersIcon, DoorOpen } from "lucide-react";
export const menu = [
    { label: "Dashboard", icon: <HomeIcon size={20} />, onClick: () => console.log("Dashboard") },
    { label: "Reservas", icon: <CalendarIcon size={20} />, onClick: () => console.log("Reservas") },
    { label: "Usuarios", icon: <UsersIcon size={20} />, onClick: () => console.log("Usuarios") },
    { label: "Dashboard", icon: <HomeIcon size={20} />, onClick: () => console.log("Dashboard") },
    { label: "Reservas", icon: <CalendarIcon size={20} />, onClick: () => console.log("Reservas") },
    { label: "Usuarios", icon: <UsersIcon size={20} />, onClick: () => console.log("Usuarios") },
  ];

export const footerMenu = [
    { label: "Exit", icon: <DoorOpen size={20} />, onClick: () => console.log("Exit") },
  ];

export const itemsUsers = [
    {
      key: '1',
      label: 'Tab 1',
      children: 'Content of Tab Pane 1',
    },
    {
      key: '2',
      label: 'Tab 2',
      children: 'Content of Tab Pane 2',
    },
    {
      key: '3',
      label: 'Tab 3',
      children: 'Content of Tab Pane 3',
    },
  ];