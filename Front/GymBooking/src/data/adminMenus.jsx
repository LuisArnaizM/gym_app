import { Gauge, CalendarIcon, UsersIcon, LogOut ,Dumbbell, Tags  } from "lucide-react";
import NameSearchFilter from '../components/NameSearchFilter';
import PaginationControl from '../components/PaginationControl';
import SlotDataList from '../components/SlotDataList';
import DynamicForm from '../components/DynamicForm';
import AlertManager from '../manager/AlertManager';
import { serviceData, userData, reservationData, tagData } from "./mockData";
import { userFormInputs, serviceFormInputs, tagsFormInputs } from "./adminForms";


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


export const usersTabs = [
    {
      key: '1',
      label: 'Lista',
      children:<div>
        <div style={{display:"flex", justifyContent:"end",alignItems:"end", gap:"0.5rem",marginBottom:"1rem"}}>
          {/* <DateRangeFilter/> */}
          <NameSearchFilter/>
        </div>
        <SlotDataList data={userData} />

        <PaginationControl
        current={1}
        total={50} // Total de elementos
        pageSize={10}
        />
      </div>,
    },
    {
      key: '2',
      label: 'Crear',
      children: <DynamicForm inputs={userFormInputs} onSubmit={handleSubmit} />,
    },
  ];
export const servicesTabs = [
    {
      key: '1',
      label: 'Lista',
      children:<div>
        <div style={{display:"flex", justifyContent:"end",alignItems:"end", gap:"0.5rem",marginBottom:"1rem"}}>
          {/* <DateRangeFilter/> */}
          <NameSearchFilter/>
        </div>
        <SlotDataList data={serviceData} />

        <PaginationControl
        current={1}
        total={50} // Total de elementos
        pageSize={10}
        />
      </div>,
    },
    {
      key: '2',
      label: 'Crear',
      children: <DynamicForm inputs={serviceFormInputs} onSubmit={handleSubmit} />,
    },
  ];

export const bookingTabs = [
    {
      key: '1',
      label: 'Lista',
      children:<div>
        <div style={{display:"flex", justifyContent:"end",alignItems:"end", gap:"0.5rem",marginBottom:"1rem"}}>
          {/* <DateRangeFilter/> */}
          <NameSearchFilter/>
        </div>
        <SlotDataList data={reservationData} />

        <PaginationControl
        current={1}
        total={50} // Total de elementos
        pageSize={10}
        />
      </div>,
    },
    {
      key: '2',
      label: 'Crear',
      children: 'Content of Tab Pane 2',
    },
  ];

export const tagsTabs = [
    {
      key: '1',
      label: 'Lista',
      children:<div>
        <div style={{display:"flex", justifyContent:"end",alignItems:"end", gap:"0.5rem",marginBottom:"1rem"}}>
          {/* <DateRangeFilter/> */}
          <NameSearchFilter/>
        </div>
        <SlotDataList data={tagData} />

        <PaginationControl
        current={1}
        total={50} // Total de elementos
        pageSize={10}
        />
      </div>,
    },
    {
      key: '2',
      label: 'Crear',
      children: <DynamicForm inputs={tagsFormInputs} onSubmit={handleSubmit} />,
    },
  ];