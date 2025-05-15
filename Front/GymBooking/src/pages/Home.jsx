// src/pages/Home.jsx
import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import '../styles/Components/Header.scss'
import '../styles/Pages/Home.scss'
import gymBg from '../assets/img/gymBg.jpg'
import avatar1 from '../assets/img/Avatar1.png'
import avatar2 from '../assets/img/Avatar2.png'
import avatar3 from '../assets/img/Avatar3.png'

export const Home = () => {
  return (
    <>
      <Header title1="TRANSFORMA" title2="TU CUERPO HOY" />

      <div className="home-page">
        <div className="container">
          <section className="info-header">
            <div className="info-header-top">
              <h2>¿QUÉ TE OFRECEMOS?</h2>
              <div className="buttons-group">
                <Link to="/nosotros" className="button button-primary-outline">
                  Contáctanos
                </Link>
                <Link to="/servicios" className="button button-primary">
                  Saber más
                </Link>
              </div>
            </div>

            <div className="offer-item">
              <h4>Entrenamiento Funcional y de Fuerza</h4>
              <p>
                Desarrolla músculo, mejora tu resistencia y maximiza tu rendimiento
                físico.
              </p>
            </div>

            <div className="offer-item">
              <h4>Programas Personalizados</h4>
              <p>
                Diseñados especialmente para tus necesidades, ya sea que busques
                corregir tu postura, ganar fuerza o simplemente sentirte mejor.
              </p>
            </div>

            <div className="offer-item">
              <h4>Asesoramiento Profesional</h4>
              <p>
                Nuestros entrenadores certificados están aquí para guiarte en cada
                paso de tu transformación.
              </p>
            </div>

            <div className="image-block">
              <img src={gymBg} alt="Entrenamiento funcional" />
            </div>
          </section>

          <section className="reviews-section">
            <h2>Reviews de nuestros clientes</h2>
            <div className="reviews-grid">
              <div className="review-card">
                <p>Llevo meses entrenando y la diferencia es brutal. Aquí realmente escuchan tus objetivos y crean planes específicos para ti. Además, el lugar es moderno y muy cómodo. ¡Mi gimnasio favorito!</p>
                <div className="reviewer">
                  <img src={avatar1} alt="Carlos Rodríguez" />
                  <span>Carlos Rodríguez</span>
                </div>
              </div>
              <div className="review-card">
                <p>Nunca pensé que un gimnasio pudiera ayudarme tanto con mi postura. No solo mejoré mi fuerza física, sino que también aprendí a moverme correctamente. Los entrenadores son súper profesionales y el ambiente es increíblemente motivador. ¡Lo recomiendo al 100%!</p>
                <div className="reviewer">
                  <img src={avatar2} alt="Laura Martínez" />
                  <span>Laura Martínez</span>
                </div>
              </div>
              <div className="review-card">
                <p>Entrenar en este gimnasio ha sido un antes y un después para mí. La atención personalizada y la calidad de los entrenamientos son insuperables. Además, tienen un ambiente súper amigable y profesional que te anima a dar siempre lo mejor. ¡Estoy muy feliz con mis resultados!</p>
                <div className="reviewer">
                  <img src={avatar3} alt="Ana Sánchez" />
                  <span>Ana Sánchez</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

export default Home
