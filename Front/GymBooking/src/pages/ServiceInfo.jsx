import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import ServiceData from '../components/ServiceData';

const API_URL = 'http://127.0.0.1:8000';

function ServiceInfo() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem('access_token');

  useEffect(() => {
    axios
      .get(`${API_URL}/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        setService(res.data);
        console.log(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error al obtener servicio:', err);
        setError('Servicio no encontrado');
        setLoading(false);
      });
  }, [id, token]);

  if (loading) return <p>Cargando...</p>;
  if (error || !service) return <h2>{error || 'Servicio no encontrado'}</h2>;

  return <ServiceData service={service} />;
}

export default ServiceInfo;
