
import React from 'react'
import { ServiceCard } from '../components/ServiceCard';
import '../styles/Pages/Services.scss';

import imagen1 from '../assets/imagen1.jpg';
import imagen2 from '../assets/imagen2.jpg';
import Navbar from '../components/Navbar';
import Header from '../components/Header';

export const Services = () => {

  const data = [
    {
      id: 1,
      name: "Entrenamiento Personalizado",
      img: imagen1
    },
    {
      id: 2,
      name: "Entrenamiento en Grupo",
      img: imagen2
    },
    {
      id: 3,
      name: "Entrenamiento Funcional",
      img: imagen1
    },
    {
      id: 4,
      name: "Entrenamiento de Fuerza",
      img: imagen2
    },
    {
      id: 5,
      name: "Entrenamiento de Resistencia",
      img: imagen1
    },
    {
      id: 6,
      name: "Entrenamiento de Flexibilidad",
      img: imagen2
    }
  ]
  
  return (

    <>
      <Header />
      <div className='service-section'>
        <div className='service-title'>
          <h2> CONOCE NUESTRO PROGRAMA</h2>
          <div className="service-buttons">
            <button className='contact-button'> Contáctanos</button>
            <button className='more-info-button'> Saber más </button>
          </div>
        </div>

        <div className='services-container'>
            {data.map((service) => (
                <ServiceCard key={service.id} name={service.name} img={service.img} />
            ))}
        </div>
      </div>
    </>
  )
}

export default Services;