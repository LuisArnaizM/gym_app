import React, { useState } from 'react';
import axios from 'axios';
import '../styles/Pages/ServiceData.scss';
import AlertManager from '../manager/AlertManager';
import { Heart, Clock, Users, CreditCard, Dumbbell} from 'lucide-react';

const API_URL = 'http://127.0.0.1:8000';

export default function ServiceData({ service }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedApptId, setSelectedApptId] = useState('');
  const [slotOptions, setSlotOptions] = useState([]);
  const [capacityMap, setCapacityMap] = useState({});

  const token = localStorage.getItem('access_token');

  const handleOpen = () => {
    axios
      .get(`${API_URL}/appointments/${service.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(({ data }) => {
        let appts = Array.isArray(data) ? data : [data];
        const now = new Date();

        const future = appts
          .filter(a => new Date(a.start) > now)
          .sort((a, b) => new Date(a.start) - new Date(b.start));

        const options = future.map(a => ({
          id: a.id,
          label: (() => {
            const start = new Date(a.start);
            const end = new Date(a.end);
            const dateStr = start.toLocaleDateString('es-ES', {
              day: '2-digit', month: '2-digit', year: 'numeric'
            });
            const startTime = start.toLocaleTimeString('es-ES', {
              hour: '2-digit', minute: '2-digit'
            });
            const endTime = end.toLocaleTimeString('es-ES', {
              hour: '2-digit', minute: '2-digit'
            });
            return `${dateStr} · ${startTime}–${endTime}`;
          })(),
          startISO: a.start,
          remaining: a.remaining_capacity
        }));

        const capMap = {};
        options.forEach(o => { capMap[o.id] = o.remaining; });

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
    setSelectedApptId(Number(e.target.value));
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedApptId('');
    setSlotOptions([]);
    setCapacityMap({});
  };

  const handleSubmit = e => {
    e.preventDefault();
    const sel = slotOptions.find(o => o.id === selectedApptId);
    if (!sel) return;

    const payload = {
      service_id: service.id,
      start: sel.startISO,
      num_attendees: 1
    };

    axios
      .post(`${API_URL}/bookings/`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        AlertManager.toast('success', "Reserva creada con exito");
        handleClose();
      })
      .catch(err => {
        AlertManager.toast('error', "Asegurese de haber iniciado sesión o contacte con soporte");
        console.error('Error creando reserva:', err.response?.data || err);
      });
  };

  const remaining = capacityMap[selectedApptId] ?? 0;

  return (
    <div className='service-container' style={{
      backgroundImage: `url(${service.url_profile})`,
    }}>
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
            <p>{service.desc}</p>
            <div className="service-stats">
              <div className="stat-slot">
                <Clock color="#e63946" size={32} />
                <p>{service.duration_hours * 60}min</p>
              </div>
              <div className="stat-slot">
                <Users color="#e63946" size={32} />
                <p>{service.capacity}</p>
              </div>
              <div className="stat-slot">
                <CreditCard   color="#e63946" size={32} />
                <p>{service.price}$</p>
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
            
            {/* HEADER */}
            <div className="modal-header">
              <div className="modal-header-title">
                <Dumbbell size={40} color="#e63946" />
                <h2 className="modal-title">Reservar Clase</h2>
              </div>
                <p className="modal-subtitle">
                  Asegurate de haber iniciado sesión para realizar la reserva, si no tiene cuenta, contactenos para su registro.
                </p>
            </div>

            {/* FORMULARIO */}
            <form onSubmit={handleSubmit}>
              <div className="modal-field">
                <label>Hora:</label>
                <select value={selectedApptId} onChange={handleSelect} required>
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
                  className="button button-primary-outline"
                  onClick={handleClose}
                >
                  Cancelar
                </button>
              </div>
            </form>

            {/* FOOTER */}
            <div className="modal-footer">
              <p>¿Tienes dudas o necesitas ayuda?</p>
              <a href="/contacto" className="contact-link">Contáctanos aquí</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
