import React from 'react';
import { Upload, message } from 'antd';
import { InboxOutlined } from '@ant-design/icons';

export const userFormInputs = [
    {
      name: 'nombre',
      label: 'Nombre',
      type: 'input',
      placeholder: 'Introduce el nombre',
      rules: [{ required: true, message: 'El nombre es obligatorio' }],
    },
    {
      name: 'email',
      label: 'Email',
      type: 'input',
      placeholder: 'Introduce el email',
      rules: [
        { required: true, message: 'El email es obligatorio' },
        { type: 'email', message: 'Introduce un email válido' },
      ],
    },
    {
      name: 'telefono',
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
  ];

const { Dragger } = Upload;

export const serviceFormInputs = [
  {
    name: 'nombre',
    label: 'Nombre del servicio',
    type: 'input',
    placeholder: 'Ej. Spinning, Yoga...',
    rules: [{ required: true, message: 'El nombre es obligatorio' }],
  },
  {
    name: 'descripcion',
    label: 'Descripción',
    type: 'textarea',
    placeholder: 'Describe el servicio...',
    rules: [{ required: true, message: 'La descripción es obligatoria' }],
  },
  {
    name: 'status',
    label: 'Estado',
    type: 'select',
    placeholder: 'Selecciona el estado',
    options: [
      { value: 'activo', label: 'Activo' },
      { value: 'inactivo', label: 'Inactivo' },
    ],
    rules: [{ required: true, message: 'El estado es obligatorio' }],
  },
  {
    name: 'capacidad',
    label: 'Capacidad máxima',
    type: 'number',
    props: { min: 1 },
    rules: [{ required: true, message: 'La capacidad es obligatoria' }],
  },
  {
    name: 'disponibilidad',
    label: 'Límite de reserva (dias)',
    type: 'number',
    props: { min: 1 },
    rules: [{ required: true, message: 'La disponibilidad es obligatoria' }],
  },
  {
    name: 'duracion',
    label: 'Duración (minutos)',
    type: 'number',
    props: { min: 1 },
    rules: [{ required: true, message: 'La duración es obligatoria' }],
  },
  {
    name: 'imagenes',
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