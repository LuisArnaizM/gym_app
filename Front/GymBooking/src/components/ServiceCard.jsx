import React from 'react';
import { Link } from 'react-router-dom';

export const ServiceCard = ({ id, name, img }) => {
  return (
    <Link to={`/servicios/${id}`} className='service-card'>
      <div
        className="image-layer"
        style={{ backgroundImage: `url(${img})` }}
      />
      <h4>{name}</h4>
    </Link>
  );
};

export default ServiceCard;
