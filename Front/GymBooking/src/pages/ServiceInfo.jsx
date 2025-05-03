import { useParams } from 'react-router-dom';
import { serviceData } from '../data/serviceData';
import ServiceData from '../components/ServiceData';


function ServiceInfo() {
  const { id } = useParams();
  const service = serviceData.find((item) => item.id === parseInt(id));

  if (!service) {
    return <h2>Servicio no encontrado</h2>;
  }

  return (
    <>
      <ServiceData service={service} />
    </>
  );
}

export default ServiceInfo;
