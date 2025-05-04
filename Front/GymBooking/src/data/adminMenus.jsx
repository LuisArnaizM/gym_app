import { Gauge, CalendarIcon, UsersIcon, LogOut ,Dumbbell, Tags  } from "lucide-react";
import AlertManager from '../manager/AlertManager';


export const menu = [
  { label: "Dashboard", icon: <Gauge size={20} />, path: '/admin/dashboard' },
  { label: "Servicios", icon: <Dumbbell size={20} />, path: '/admin/servicios' },
  { label: "Reservas", icon: <CalendarIcon size={20} />, path: '/admin/reservas' },
  { label: "Usuarios", icon: <UsersIcon size={20} />, path: '/admin/usuarios' },
  { label: "Tags", icon: <Tags size={20} />, path: '/admin/tags' },
];

export const footerMenu = [
    { label: "Exit", icon: <LogOut  size={20} />, onClick: () => AlertManager.confirm({
      title: '¿Eliminar clase?',
      content: 'Esta acción no se puede deshacer.',
      onOk: () => console.log('Eliminado'),
      onCancel: () => console.log('Cancelado'),
    }) },
  ];

  //TODO esta funcion se podria identificar el form para llamar luego al CRUD necesario con la data
  export const handleSubmit = (values) => {
    console.log('Formulario enviado:', values);
  };

