import React from 'react'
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

  const serviceData = [
    {
      id: 1,
      name: "CrossFit Funcional",
      descripcion: "Entrenamientos de alta intensidad enfocados en mejorar fuerza, resistencia y potencia con ejercicios funcionales. Ideal para quienes buscan superarse y mantenerse en forma.",
      capacidad: "20",
      duracion: "60 min",
      imagenes: imgCrossfit,
    },
    {
      id: 2,
      name: "Yoga Dinámico",
      descripcion: "Sesiones fluidas que combinan fuerza, flexibilidad y respiración para mejorar el equilibrio cuerpo-mente. Apto para todos los niveles.",
      capacidad: "25",
      duracion: "60 min",
      imagenes: imgYoga,
    },
    {
      id: 3,
      name: "Boxeo Fitness",
      descripcion: "Clase intensa y divertida que combina golpes, desplazamientos y ejercicios de tonificación. Mejora tu coordinación, quema calorías y libera estrés.",
      capacidad: "18",
      duracion: "50 min",
      imagenes: imgBoxeo,
    },
    {
      id: 4,
      name: "Zumba",
      descripcion: "Entrena bailando al ritmo de la música latina y actual. Quema calorías y diviértete con coreografías fáciles y enérgicas.",
      capacidad: "30",
      duracion: "55 min",
      imagenes: imgZumba,
    },
    {
      id: 5,
      name: "Pilates",
      descripcion: "Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición.",
      capacidad: "25",
      duracion: "60 min",
      imagenes: imgPilates,
    },
    {
      id: 6,
      name: "Spinning",
      descripcion: "Entrenamiento cardiovascular sobre bicicleta estática con música motivadora. Mejora tu resistencia, quema calorías y fortalece piernas y glúteos en un ambiente lleno de energía.",
      capacidad: "20",
      duracion: "50 min",
      imagenes: imgSpinning,
    }
  ];
  
  
  return (

    <>
      <Header title1="Clases" title2="Colectivas"/>
      <div className='service-section'>
        <div className='service-title'>
          <h2> CONOCE NUESTRO PROGRAMA</h2>
          <div className="service-buttons">
            <button className='contact-button'> Contáctanos</button>
            <button className='more-info-button'> Saber más </button>
          </div>
        </div>
        <div className='services-container'>
            {serviceData.map((service) => (
                <ServiceCard key={service.id} id={service.id} name={service.name} img={service.imagenes} />
            ))}
        </div>
      </div>
    </>
  )
}

export default Services;