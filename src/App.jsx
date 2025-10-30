/**
 * Componente App - Componente raíz de la aplicación
 * 
 * Responsabilidad Única (S de SOLID): 
 * Este componente solo se encarga de configurar las rutas de la aplicación
 * 
 * Principio Abierto/Cerrado (O de SOLID):
 * Podemos agregar nuevas rutas sin modificar la estructura base
 * 
 * Principio de Inversión de Dependencias (D de SOLID):
 * Los componentes se inyectan como dependencias a través de las rutas
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Proyectos from "./pages/Proyectos";
import "./styles/global.css";

/**
 * Componente principal de la aplicación
 * Configura el enrutamiento y el layout general
 * 
 * @returns {JSX.Element} Aplicación completa
 */
export default function App() {
  return (
    <BrowserRouter>
      {/* Encabezado visible en todas las páginas */}
      <Header />
      
      {/* Definición de rutas de la aplicación */}
      <Routes>
        {/* Ruta principal - Página de inicio */}
        <Route path="/" element={<Home />} />
        
        {/* Ruta de proyectos */}
        <Route path="/proyectos" element={<Proyectos />} />
        
        {/* Ruta 404 - Página no encontrada (opcional) */}
        <Route 
          path="*" 
          element={
            <main className="container mt-lg">
              <h2>404 - Página no encontrada</h2>
              <p>La página que buscas no existe.</p>
            </main>
          } 
        />
      </Routes>
      
      {/* Pie de página visible en todas las páginas */}
      <Footer />
      
      {/* Botón flotante para volver arriba */}
      <ScrollToTop />
    </BrowserRouter>
  );
}
