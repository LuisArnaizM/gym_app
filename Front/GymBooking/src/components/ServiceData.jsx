// src/components/ServiceData.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Pages/ServiceData.scss';
import { Heart, Clock, Users } from 'lucide-react';

export default function ServiceData({ service }) {
  const [showModal, setShowModal] = useState(false);
  const [userId, setUserId] = useState(null);
  const [selectedApptId, setSelectedApptId] = useState('');
  const [slotOptions, setSlotOptions] = useState([]);
  const [capacityMap, setCapacityMap] = useState({});

  const token = localStorage.getItem('access_token');

  // Obtener ID de usuario al montar
  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/users/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setUserId(res.data.id))
      .catch(err => console.error('Error fetching current user:', err));
  }, [token]);

  // Abrir modal y cargar franjas
  const handleOpen = () => {
    axios
      .get(`http://127.0.0.1:8000/appointments/${service.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(response => {
        let appts = response.data;
        if (!Array.isArray(appts)) appts = [appts];

        const now = new Date();
        const future = appts
          .filter(a => new Date(a.start) > now)
          .sort((a, b) => new Date(a.start) - new Date(b.start));

        const options = [];
        const capMap = {};

        future.forEach(a => {
          const start = new Date(a.start);
          const end   = new Date(a.end);
          const dateStr = start.toLocaleDateString('es-ES', {
            day: '2-digit', month: '2-digit', year: 'numeric'
          });
          const startTime = start.toLocaleTimeString('es-ES', {
            hour: '2-digit', minute: '2-digit'
          });
          const endTime = end.toLocaleTimeString('es-ES', {
            hour: '2-digit', minute: '2-digit'
          });

          options.push({
            id: a.id,
            label: `${dateStr} · ${startTime}–${endTime}`
          });

          capMap[a.id] = a.remaining_capacity;
        });

        setSlotOptions(options);
        setCapacityMap(capMap);
        setShowModal(true);
      })
      .catch(err => {
        console.error('Error al obtener appointments:', err);
        setShowModal(true);
      });
  };

  const handleSelect = e => {
    setSelectedApptId(e.target.value);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedApptId('');
    setSlotOptions([]);
    setCapacityMap({});
  };

  const handleSubmit = e => {
    e.preventDefault();
    const payload = {
      user_id: userId,
      appointment_id: Number(selectedApptId),
      num_attendees: 1
    };
    axios
      .post('http://127.0.0.1:8000/bookings/', payload, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        console.log('Reserva creada:', res.data);
        handleClose();
      })
      .catch(err => {
        console.error('Error creando reserva:', err.response?.data || err);
      });
  };

  const remaining = capacityMap[selectedApptId] ?? 0;

  return (
    <div className='service-container'>
      <div className="container">
        <div className='service-title'>
          <strong>Clases</strong>
          <h2>{service.name}</h2>
        </div>
        <div className='service-data'>
          <div className="service-data-info">
            <div className="service-data-title">
              <Heart color="#e63946" size={40} />
              <h2>{service.name}</h2>
            </div>
            <p>{service.descripcion}</p>
            <div className="service-stats">
              <div className="stat-slot">
                <Clock color="#e63946" size={32} />
                <p>{service.duracion}</p>
              </div>
              <div className="stat-slot">
                <Users color="#e63946" size={32} />
                <p>{service.capacidad}</p>
              </div>
            </div>
          </div>
          <button className='button button-primary' onClick={handleOpen}>
            Reservar
          </button>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h2 className="modal-title">Formulario de reserva</h2>
            <form onSubmit={handleSubmit}>
              <div className="modal-field">
                <label>Hora:</label>
                <select
                  value={selectedApptId}
                  onChange={handleSelect}
                  required
                >
                  <option value="">— Selecciona una hora —</option>
                  {slotOptions.map(opt => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="modal-field">
                <label>Plazas disponibles:</label>
                <p>{selectedApptId ? `${remaining} plazas` : '—'}</p>
              </div>
              <div className="modal-actions">
                <button
                  type="submit"
                  className="button button-primary"
                  disabled={!selectedApptId || remaining === 0}
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  className="button"
                  onClick={handleClose}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
