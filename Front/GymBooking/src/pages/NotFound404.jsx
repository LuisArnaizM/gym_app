import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Pages/NotFound404.scss';

const NotFound404 = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <h1>404</h1>
        <h2>Página no encontrada</h2>
        <p>Lo sentimos, la página que estás buscando no existe o ha sido movida.</p>
        <Link to="/" className="button button-primary">Volver al inicio</Link>
      </div>
    </div>
  );
};

export default NotFound404;
