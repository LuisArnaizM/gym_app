// src/pages/Services.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ServiceCard } from '../components/ServiceCard';
import '../styles/Pages/Services.scss';
import Header from '../components/Header';

import imgCrossfit from '../assets/img/crossfit.jpg';
import imgYoga from '../assets/img/yoga.jpg';
import imgBoxeo from '../assets/img/boxeo-fitness.jpg';
import imgZumba from '../assets/img/zumba.jpg';
import imgPilates from '../assets/img/pilates.jpg';
import imgSpinning from '../assets/img/spinning.jpg';

export const Services = () => {
  const [services, setServices] = useState([]);
  const token = localStorage.getItem('access_token');

  // array con las imágenes locales en el orden deseado
  const localImages = [
    imgCrossfit,
    imgYoga,
    imgBoxeo,
    imgZumba,
    imgPilates,
    imgSpinning
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/services/', {
          params: {
            page_num: 1,
            page_size: 100
          },
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setServices(res.data.results || []);
      } catch (err) {
        console.error('Error al cargar servicios:', err);
      }
    };

    fetchServices();
  }, [token]);

  return (
    <>
      <Header title1="Clases" title2="Colectivas" />

      <div className="service-section">
        <div className="container">
          <div className="service-title">
            <h2>CONOCE NUESTRO PROGRAMA</h2>
            <div className="service-buttons">
              <button className='button button-primary-outline'> Contáctanos</button>
              <button className='button button-primary'> Saber más </button>
            </div>
          </div>

          <div className="services-container">
            {services.length === 0 ? (
              <p>No hay servicios disponibles.</p>
            ) : (
              services.map((service, idx) => {
                const imgSrc = localImages[idx] || service.url_image;
                return (
                  <ServiceCard
                    key={service.id}
                    id={service.id}
                    name={service.name}
                    img={imgSrc}
                  />
                );
              })
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
