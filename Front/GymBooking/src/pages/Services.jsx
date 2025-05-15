import React from 'react'
import { ServiceCard } from '../components/ServiceCard';
import '../styles/Pages/Services.scss';
import Header from '../components/Header';

import { serviceData } from '../data/serviceData';


export const Services = () => {
  return (

    <>
      <Header title1="Clases" title2="Colectivas"/>

      
      <div className='service-section'>
        <div className="container">
          <div className='service-title'>
            <h2> CONOCE NUESTRO PROGRAMA</h2>
            <div className="service-buttons">
              <button className='button button-primary-outline'> Contáctanos</button>
              <button className='button button-primary'> Saber más </button>
            </div>
          </div>
          <div className='services-container'>
              {serviceData.map((service) => (
                  <ServiceCard key={service.id} id={service.id} name={service.name} img={service.imagenes} />
              ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Services;