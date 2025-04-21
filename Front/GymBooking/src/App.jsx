import './App.css'
import ServiceData from '../src/components/ServiceData';
import Footer from '../src/components/Footer';

<<<<<<< Updated upstream
const serviceData ={
  id: 1,
  name: "Pilates",
  descripcion: "Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición. Acceso ilimitado a miles de películas y series en alta definición.",
  capacidad: "25",
  duracion: "60 min",
  imagenes: [
    "https://via.placeholder.com/100x150?text=Movie+1",
    "https://via.placeholder.com/100x150?text=Movie+2"
  ]
};
=======
import './styles/Variables.scss'
import './styles/Global.scss'
import './styles/Layouts.scss'

import ServiceInfo from './pages/ServiceInfo'
import Services from './pages/Services'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
>>>>>>> Stashed changes

function App() {

  return (
    <>
      <ServiceData service={serviceData} />
      <Footer></Footer>
    </>
  )
}

export default App
