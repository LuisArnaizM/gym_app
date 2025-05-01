import { Pencil, Trash2 } from 'lucide-react';
import DataAdapter from '../manager/DataAdapter';
import Tables from '../manager/Global.js';

  export const serviceData = [
    {
      image: 'https://via.placeholder.com/48',
      title: 'Spinning',
      subtitle: 'Lunes 9:00 AM',
      extraData: '20 inscritos',
      actions: [
        { icon: <Pencil size={18} />, label: 'Editar', onClick: () => console.log('Editar Spinning') },
        { icon: <Trash2 size={18} />, label: 'Eliminar', onClick: () => console.log('Eliminar Spinning') },
      ],
    },
    {
      image: 'https://via.placeholder.com/48',
      title: 'Yoga',
      subtitle: 'Martes 7:00 PM',
      extraData: '15 inscritos',
      actions: [
        { icon: <Pencil size={18} />, label: 'Editar', onClick: () => console.log('Editar Yoga') },
        { icon: <Trash2 size={18} />, label: 'Eliminar', onClick: () => DataAdapter.openDeleteConfirm(Tables.SERVICES, 1) },
      ],
    },
  ];

export const userData = [
  {
    image: 'https://via.placeholder.com/48',
    title: 'Juan Pérez',
    subtitle: 'Cliente desde 2023',
    extraData: 'Membresía activa',
    actions: [
      { icon: <Pencil size={18} />, label: 'Editar', onClick: () => console.log('Editar Juan') },
      { icon: <Trash2 size={18} />, label: 'Eliminar', onClick: () => console.log('Eliminar Juan') },
    ],
  },
  {
    image: 'https://via.placeholder.com/48',
    title: 'Ana Torres',
    subtitle: 'Entrenadora de fuerza',
    extraData: '5 clases asignadas',
    actions: [
      { icon: <Pencil size={18} />, label: 'Editar', onClick: () => console.log('Editar Ana') },
      { icon: <Trash2 size={18} />, label: 'Eliminar', onClick: () => console.log('Eliminar Ana') },
    ],
  },
];

export const reservationData = [
    {
      image: 'https://via.placeholder.com/48',
      title: 'Carlos Medina',
      subtitle: 'Reservó Spinning',
      extraData: 'Lunes 9:00 AM',
      actions: [
        { icon: <Pencil size={18} />, label: 'Editar', onClick: () => console.log('Editar reserva de Carlos') },
        { icon: <Trash2 size={18} />, label: 'Eliminar', onClick: () => console.log('Eliminar reserva de Carlos') },
      ],
    },
    {
      image: 'https://via.placeholder.com/48',
      title: 'Lucía Ríos',
      subtitle: 'Reservó Yoga',
      extraData: 'Martes 7:00 PM',
      actions: [
        { icon: <Pencil size={18} />, label: 'Editar', onClick: () => console.log('Editar reserva de Lucía') },
        { icon: <Trash2 size={18} />, label: 'Eliminar', onClick: () => console.log('Eliminar reserva de Lucía') },
      ],
    },
  ];


  export const tagData = [
    {
      image: 'https://via.placeholder.com/48',
      title: 'Cardio',
      subtitle: 'Etiqueta general',
      extraData: 'Usada en 8 clases',
      actions: [
        { icon: <Pencil size={18} />, label: 'Editar', onClick: () => console.log('Editar tag Cardio') },
        { icon: <Trash2 size={18} />, label: 'Eliminar', onClick: () => console.log('Eliminar tag Cardio') },
      ],
    },
    {
      image: 'https://via.placeholder.com/48',
      title: 'Nivel Avanzado',
      subtitle: 'Clasificación por dificultad',
      extraData: 'Aplicado en 5 servicios',
      actions: [
        { icon: <Pencil size={18} />, label: 'Editar', onClick: () => console.log('Editar tag Nivel Avanzado') },
        { icon: <Trash2 size={18} />, label: 'Eliminar', onClick: () => console.log('Eliminar tag Nivel Avanzado') },
      ],
    },
  ];