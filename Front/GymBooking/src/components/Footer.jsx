import { Link } from 'react-router-dom';
import { Dumbbell, Facebook, Twitter, Instagram, Linkedin, Youtube, Github } from 'lucide-react';


import '../styles/Components/Footer.scss'


export default function Footer() {

  return (
    <div className='footer-container'>
        <div className="container">
        <div className="footer-row">
            <div className="footer-title">
                <h2><Dumbbell size={32} strokeWidth={2} />GYM MASTER</h2>
                <h3>Focus and Energy Bost</h3>
            </div>
            <div className="footer-nav">
                <div className="footer-column">
                    <p className="footer-topic">HOME</p>
                    <Link to="#">INICIO</Link>
                </div>
                <div className="footer-column">
                    <p className="footer-topic">SERVICIOS</p>
                    <Link to="#">PILATES</Link>
                    <Link to="#">ZUMBA</Link>
                    <Link to="#">KARATE</Link>
                </div>
                <div className="footer-column">
                    <p className="footer-topic">NOSOTROS</p>
                    <Link to="#">MÁS INFORMACIÓN</Link>
                    <Link to="#">CONTACTO</Link>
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
