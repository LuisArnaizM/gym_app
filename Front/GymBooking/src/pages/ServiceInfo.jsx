import ServiceData from '../components/ServiceData';
import Footer from '../components/Footer';

const serviceData = {
  id: 1,
  name: "Pilates",
  descripcion: `Durante la sesión, se trabajan ejercicios enfocados en el fortalecimiento del core, mejora de la postura, aumento de la flexibilidad y control de la respiración. Se combinan movimientos suaves y controlados con técnicas de concentración corporal, lo que ayuda a prevenir lesiones, reducir el estrés y mejorar el equilibrio físico y mental.`,
  capacidad: "25",
  duracion: "60 min",
  imagenes: [
    "https://via.placeholder.com/100x150?text=Movie+1",
    "https://via.placeholder.com/100x150?text=Movie+2"
  ]
};

function ServiceInfo() {
  return (
    <>
      <ServiceData service={serviceData} />
    </>
  );
}

export default ServiceInfo;
