import ServiceData from '../components/ServiceData';
import Footer from '../components/Footer';

const serviceData = {
  id: 1,
  name: "Pilates",
  descripcion: "Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición.",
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
