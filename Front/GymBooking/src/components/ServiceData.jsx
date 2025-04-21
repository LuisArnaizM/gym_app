import '../styles/Pages/ServiceData.scss'
import { Heart, Clock, Users } from 'lucide-react';

export default function ServiceData({ service }) {

  return (
    <div className='service-container'>

        <div className="container">
            <div className='service-title'>
                <strong>
                Clases
                </strong>
                <h2>
                    {service.name}  
                </h2>
            </div>

            <div className='service-data'>

                <div className="service-data-info">
                    
                <div className="service-data-title">
                    <Heart color="#e63946" size={40} />
                    
                    <h2>
                    {service.name}
                    </h2>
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

                <button className='button button-primary'>
                    Reservar
                </button>
            </div>
        </div>
    </div>
  );
}
