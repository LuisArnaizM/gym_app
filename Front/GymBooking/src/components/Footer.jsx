import { Link } from 'react-router-dom';
import {
  Dumbbell, Facebook, Twitter, Instagram, Linkedin, Youtube, Github,
  Home, HeartPulse, Info, Phone
} from 'lucide-react';

import '../styles/Components/Footer.scss';

export default function Footer() {
  return (
    <div className='footer-container'>
      <div className="container">
        <div className="footer-row">
          <div className="footer-title">
            <h2><Dumbbell size={32} strokeWidth={2} />GYM MASTER</h2>
            <h3>Focus and Energy Boost</h3>
          </div>

          <div className="footer-nav">
            <div className="footer-column">
              <p className="footer-topic"><Home size={16} /> HOME</p>
              <Link to="#">Inicio</Link>
            </div>
            <div className="footer-column">
              <p className="footer-topic"><HeartPulse size={16} /> SERVICIOS</p>
              <Link to="#">Pilates</Link>
              <Link to="#">Zumba</Link>
              <Link to="#">Karate</Link>
            </div>
            <div className="footer-column">
              <p className="footer-topic"><Info size={16} /> NOSOTROS</p>
              <Link to="#">Más información</Link>
              <Link to="#">Contacto</Link>
            </div>
          </div>
        </div>

        <div className="footer-row">
          <div className='footer-social-container'>
            <div className='footer-social-media'>
              <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <Facebook size={28} />
              </Link>
              <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Twitter size={28} />
              </Link>
              <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Instagram size={28} />
              </Link>
              <Link to="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin size={28} />
              </Link>
              <Link to="https://youtube.com" target="_blank" rel="noopener noreferrer">
                <Youtube size={28} />
              </Link>
              <Link to="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github size={28} />
              </Link>
            </div>
            <p>© {new Date().getFullYear()} GYM MASTER - Todos los derechos reservados</p>
          </div>
        </div>
      </div>
    </div>
  );
}
