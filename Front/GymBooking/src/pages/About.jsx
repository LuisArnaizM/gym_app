import React from 'react';
import '../styles/Pages/About.scss';
import pesasImg from '../assets/img/imagen2.jpg';

const About = () => {
  return (
    <section className="about-section">
      <div className="about-content">
        <div className="text">
          <h2>Sobre Nosotros</h2>
          <p>
            En nuestro centro de entrenamiento funcional y crossfit, creemos en el poder del esfuerzo, la dedicación y la comunidad. Ofrecemos un espacio diseñado para desafiar tus límites, mejorar tu rendimiento físico y ayudarte a alcanzar tus objetivos personales.
          </p>
          <p>
            Nuestro equipo de entrenadores profesionales y apasionados te guiará en cada paso del camino, asegurándose de que aproveches al máximo cada sesión de entrenamiento. Nos especializamos en programas personalizados que se adaptan a todos los niveles, desde principiantes hasta atletas experimentados.
          </p>

          <h3>¿Qué nos hace diferentes?</h3>
          <ul>
            <li>✅ <strong>Entrenamiento Personalizado:</strong> Diseñamos planes específicos para tus objetivos y necesidades.</li>
            <li>🏋️ <strong>Clases Variadas:</strong> Desde crossfit y entrenamiento funcional hasta movilidad y recuperación.</li>
            <li>📅 <strong>Horarios Flexibles:</strong> Reserva tus clases de manera sencilla desde nuestra plataforma online.</li>
            <li>🤝 <strong>Comunidad Motivadora:</strong> Formarás parte de un grupo que te apoyará en todo momento.</li>
          </ul>
        </div>

        <div className="image">
          <img src={pesasImg} alt="Pesas en el gimnasio" />
        </div>
      </div>
    </section>
  );
};

export default About;
