import React from 'react';
import { Upload, message } from 'antd';
import { InboxOutlined } from '@ant-design/icons';

export const userFormInputs = [
    {
      name: 'user_name',
      label: 'Nombre',
      type: 'input',
      placeholder: 'Introduce el nombre',
      rules: [{ required: true, message: 'El nombre es obligatorio' }],
    },
    {
      name: 'user_email',
      label: 'Email',
      type: 'input',
      placeholder: 'Introduce el email',
      rules: [
        { required: true, message: 'El email es obligatorio' },
        { type: 'email', message: 'Introduce un email válido' },
      ],
    },
    {
      name: 'user_phone',
      label: 'Teléfono',
      type: 'input',
      placeholder: 'Introduce el número de teléfono',
      rules: [
        { required: true, message: 'El teléfono es obligatorio' },
        {
          pattern: /^[0-9]{7,14}$/,
          message: 'Debe contener entre 7 y 14 dígitos numéricos',
        },
      ],
    },
    {
      name: 'password',
      label: 'Contraseña',
      type: 'input',
      placeholder: 'Introduce la contraseña',
      props: { type: 'password' },
      rules: [{ required: true, message: 'La contraseña es obligatoria' }],
    },
    {
      name: 'role',
      label: 'Rol',
      type: 'select',
      placeholder: 'Selecciona el Rol',
      options: [
        { value: 'User', label: 'Usuario' },
        { value: 'Admin', label: 'Admin' },
        { value: 'Manager', label: 'Manager' }
      ],
      rules: [{ required: true, message: 'El Rol es obligatorio' }],
    },
  ];

export const appointmentFormInputs = [
    {
      name: 'service_id',
      label: 'Service',
      type: 'select',
      placeholder: 'Selecciona el Servicio',
      options: [
        { value: 'User', label: 'Usuario' },
        { value: 'Admin', label: 'Admin' },
        { value: 'Manager', label: 'Manager' }
      ],
      rules: [{ required: true, message: 'El Rol es obligatorio' }],
    },
    {
      name: 'user_id',
      label: 'Service',
      type: 'select',
      placeholder: 'Selecciona el Servicio',
      options: [
        { value: 'User', label: 'Usuario' },
        { value: 'Admin', label: 'Admin' },
        { value: 'Manager', label: 'Manager' }
      ],
      rules: [{ required: true, message: 'El Rol es obligatorio' }],
    },
    {
      name: 'time',
      label: 'Tiempos y dia',
      type: 'select',
      placeholder: 'Selecciona el Servicio',
      options: [
        { value: 'User', label: 'Usuario' },
        { value: 'Admin', label: 'Admin' },
        { value: 'Manager', label: 'Manager' }
      ],
      rules: [{ required: true, message: 'El Rol es obligatorio' }],
    },
    {
      name: 'booking_status',
      label: 'Status',
      type: 'select',
      placeholder: 'Selecciona el Servicio',
      options: [
        { value: 'User', label: 'Usuario' },
        { value: 'Admin', label: 'Admin' },
        { value: 'Manager', label: 'Manager' }
      ],
      rules: [{ required: true, message: 'El Rol es obligatorio' }],
    },
    
  ];

const { Dragger } = Upload;

export const serviceFormInputs = [
  {
    name: 'service_name',
    label: 'Nombre del servicio',
    type: 'input',
    placeholder: 'Ej. Spinning, Yoga...',
    rules: [{ required: true, message: 'El nombre es obligatorio' }],
  },
  {
    name: 'service_desc',
    label: 'Descripción',
    type: 'textarea',
    placeholder: 'Describe el servicio...',
    rules: [{ required: true, message: 'La descripción es obligatoria' }],
  },
  {
    name: 'service_status',
    label: 'Estado',
    type: 'checkbox',
    props: {}, // opcional
  },
  {
    name: 'has_tickets',
    label: 'Tickets',
    type: 'checkbox',
    props: {}, // opcional
  },
  {
    name: 'price',
    label: 'Capacidad máxima',
    type: 'number',
    props: { min: 1 },
    rules: [{ required: true, message: 'Precio es obligatorio' }],
  },
  {
    name: 'capacity',
    label: 'Capacidad máxima',
    type: 'number',
    props: { min: 1 },
    rules: [{ required: true, message: 'La capacidad es obligatoria' }],
  },
  {
    name: 'duration_seg',
    label: 'Duración (minutos)',
    type: 'number',
    props: { min: 1 },
    rules: [{ required: true, message: 'La duración es obligatoria' }],
  },
  {
    name: 'url_image',
    label: 'Imágen de servicio',
    type: 'custom',
    render: () => (
      <Dragger
        name="file"
        multiple
        accept="image/*"
        customRequest={({ file, onSuccess }) => {
          setTimeout(() => {
            message.success(`${file.name} cargado`);
            onSuccess("ok");
          }, 500);
        }}
        onChange={(info) => {
          if (info.file.status === 'done') {
            console.log('Archivo subido:', info.file);
          }
        }}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Haz clic o arrastra las imágenes aquí</p>
        <p className="ant-upload-hint">Formatos permitidos: JPG, PNG, WEBP...</p>
      </Dragger>
    ),
  },
  {
    name: 'url_profile',
    label: 'Imágenes del servicio',
    type: 'custom',
    render: () => (
      <Dragger
        name="file"
        multiple
        accept="image/*"
        customRequest={({ file, onSuccess }) => {
          setTimeout(() => {
            message.success(`${file.name} cargado`);
            onSuccess("ok");
          }, 500);
        }}
        onChange={(info) => {
          if (info.file.status === 'done') {
            console.log('Archivo subido:', info.file);
          }
        }}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Haz clic o arrastra las imágenes aquí</p>
        <p className="ant-upload-hint">Formatos permitidos: JPG, PNG, WEBP...</p>
      </Dragger>
    ),
  },
];

export const tagsFormInputs = [
  {
    name: 'nombre',
    label: 'Nombre',
    type: 'input',
    placeholder: 'Introduce el nombre',
    rules: [{ required: true, message: 'El nombre es obligatorio' }],
  }
]