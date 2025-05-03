import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Github } from 'lucide-react';

import '../styles/Components/Footer.scss'


export default function Footer() {

  return (
    <div className='footer-container'>
        <div className="container">
        <div className="footer-row">
            <div className="footer-title">
                <h2>Basic Fit Gym</h2>
                <h3>Focus and Energy Bost</h3>
            </div>
            <div className="footer-nav">
                <div className="footer-column">
                    <p className="footer-topic">Home</p>
                    <Link to="#">Inicio</Link>
                </div>
                <div className="footer-column">
                    <p className="footer-topic">Servicios</p>
                    <Link to="#">Pilates</Link>
                    <Link to="#">Zumba</Link>
                    <Link to="#">Karate</Link>
                </div>
                <div className="footer-column">
                    <p className="footer-topic">Nosotros</p>
                    <Link to="#">Mas informacion</Link>
                    <Link to="#">Contacto</Link>
                </div>
            </div>
        </div>

        <div className="footer-row">
            <div className='footer-social-container'>

            <div className='footer-social-media'>
                <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <Facebook size={28} className="text-blue-600 hover:text-blue-800 transition" />
                </Link>
                <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <Twitter size={28} className="text-sky-500 hover:text-sky-700 transition" />
                </Link>
                <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <Instagram size={28} className="text-pink-500 hover:text-pink-700 transition" />
                </Link>
                <Link to="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    <Linkedin size={28} className="text-blue-700 hover:text-blue-900 transition" />
                </Link>
                <Link to="https://youtube.com" target="_blank" rel="noopener noreferrer">
                    <Youtube size={28} className="text-red-600 hover:text-red-800 transition" />
                </Link>
                <Link to="https://github.com" target="_blank" rel="noopener noreferrer">
                    <Github size={28} className="text-gray-800 hover:text-black transition" />
                </Link>
            </div>
            <p>©Copyright All right reserved</p>

            </div>
        
            
        </div>
        </div>
        
    </div>
  );
}
