import React from 'react';
import '../styles/Pages/Dashboard.scss';

const DashboardResumen = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Panel de Administración de Reservas</h1>
      </header>

      <section className="dashboard-section">
        <div className="dashboard-card">
          <h2>Servicios</h2>
          <p>Gestiona las clases, horarios y capacidad de cada servicio.</p>
          <ul>
            <li>Visualizar todos los servicios</li>
            <li>Crear nuevos servicios</li>
            <li>Editar o eliminar servicios existentes</li>
          </ul>
        </div>

        <div className="dashboard-card">
          <h2>Reservas</h2>
          <p>Controla las reservas realizadas por los usuarios.</p>
          <ul>
            <li>Ver reservas por clase</li>
            <li>Agregar reservas manualmente</li>
            <li>Eliminar reservas individuales</li>
          </ul>
        </div>

        <div className="dashboard-card">
          <h2>Usuarios</h2>
          <p>Administra los datos de los clientes registrados.</p>
          <ul>
            <li>Consultar usuarios activos</li>
            <li>Crear nuevos perfiles</li>
            <li>Editar o eliminar usuarios</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default DashboardResumen;
