import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalStyles } from './styles/GlobalStyles'; // Importamos los estilos

// Importamos nuestros componentes y páginas
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Servicios from './pages/Servicios';
import GaleriaYResenas from './pages/GaleriaYResenas';
import Contacto from './pages/Contacto';


function App() {
  return (
    <Router>
      <GlobalStyles /> {/* Añadimos los estilos globales aquí */}
      <div className="main-bg">
        <div className="backdrop-blur">
          <Navbar />
          <main style={{maxWidth: '1280px', margin: '0 auto', padding: '2rem'}}>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/galeria" element={<GaleriaYResenas />} />
              <Route path="/contacto" element={<Contacto />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;

