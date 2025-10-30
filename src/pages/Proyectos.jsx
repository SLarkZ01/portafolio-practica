/**
 * Página Proyectos - Lista de proyectos del portafolio
 * 
 * Responsabilidad Única (S de SOLID): 
 * Esta página solo se encarga de mostrar la lista de proyectos
 * 
 * Los datos están separados y el renderizado delegado a componentes especializados
 */

import { useState } from "react";
import "../styles/home.css";
import CardProyecto from "../components/CardProyecto";

/**
 * Datos de proyectos - Separados para facilitar mantenimiento
 * En una aplicación real, esto vendría de una API o base de datos
 */
const proyectosData = [
  {
    id: 1,
    titulo: "Sitio Personal",
    descripcion: "Mi primera página web desarrollada con React y Vite, implementando las mejores prácticas de desarrollo frontend.",
    enlace: "#",
    tecnologias: ["React", "Vite", "CSS"]
  },
  {
    id: 2,
    titulo: "Gestor de Tareas",
    descripcion: "Aplicación de gestión de tareas con persistencia en localStorage y una interfaz intuitiva.",
    enlace: "#",
    tecnologias: ["React", "LocalStorage", "CSS"]
  },
  {
    id: 3,
    titulo: "API de Tareas",
    descripcion: "Servicio REST completo para gestión de tareas con autenticación y validación de datos.",
    enlace: "#",
    tecnologias: ["Node.js", "Express", "MongoDB"]
  },
  {
    id: 4,
    titulo: "Portafolio Interactivo",
    descripcion: "Portafolio personal con animaciones y diseño responsivo, optimizado para todos los dispositivos.",
    enlace: "#",
    tecnologias: ["React", "CSS Animations", "Responsive"]
  }
];

/**
 * Componente Proyectos
 * Muestra la lista de proyectos en formato de tarjetas
 * 
 * @returns {JSX.Element} Página de proyectos
 */
export default function Proyectos() {
  // Estado para manejar filtros futuros (extensibilidad)
  const [proyectosFiltrados] = useState(proyectosData);

  return (
    <main className="container mt-lg">
      {/* Encabezado de la página */}
      <header style={styles.pageHeader}>
        <h2 style={styles.pageTitle}>Mis Proyectos</h2>
        <p style={styles.pageDescription}>
          Aquí encontrarás una selección de mis trabajos más destacados. 
          Cada proyecto refleja mi pasión por crear soluciones web funcionales y atractivas.
        </p>
      </header>

      {/* Contador de proyectos */}
      <div style={styles.projectCount}>
        <span>
          📊 Total de proyectos: <strong>{proyectosFiltrados.length}</strong>
        </span>
      </div>

      {/* Grid de proyectos */}
      <div className="grid">
        {proyectosFiltrados.length > 0 ? (
          proyectosFiltrados.map((proyecto) => (
            <CardProyecto
              key={proyecto.id}
              titulo={proyecto.titulo}
              descripcion={proyecto.descripcion}
              enlace={proyecto.enlace}
              tecnologias={proyecto.tecnologias}
            />
          ))
        ) : (
          // Mensaje cuando no hay proyectos
          <p style={styles.emptyMessage}>
            No hay proyectos para mostrar en este momento.
          </p>
        )}
      </div>

      {/* Llamada a la acción */}
      <section style={styles.ctaSection}>
        <h3 style={styles.ctaTitle}>¿Tienes un proyecto en mente?</h3>
        <p style={styles.ctaText}>
          Estoy siempre abierto a nuevas oportunidades y colaboraciones.
        </p>
        <a 
          href="#contacto" 
          style={styles.ctaButton}
          aria-label="Ir a la sección de contacto"
        >
          Contáctame →
        </a>
      </section>
    </main>
  );
}

/**
 * Estilos del componente
 * Separados para mantener limpio el JSX
 */
const styles = {
  pageHeader: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  pageTitle: {
    fontSize: '2.5rem',
    color: '#222',
    marginBottom: '10px'
  },
  pageDescription: {
    fontSize: '1.1rem',
    color: '#666',
    maxWidth: '700px',
    margin: '0 auto',
    lineHeight: '1.6'
  },
  projectCount: {
    textAlign: 'center',
    marginBottom: '20px',
    padding: '10px',
    backgroundColor: '#e7f3ff',
    borderRadius: '8px',
    fontSize: '1rem',
    color: '#0056b3'
  },
  emptyMessage: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '1.1rem',
    color: '#666'
  },
  ctaSection: {
    marginTop: '50px',
    padding: '40px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    textAlign: 'center',
    border: '2px solid #e9ecef'
  },
  ctaTitle: {
    fontSize: '1.8rem',
    color: '#222',
    marginBottom: '10px'
  },
  ctaText: {
    fontSize: '1.1rem',
    color: '#666',
    marginBottom: '20px'
  },
  ctaButton: {
    display: 'inline-block',
    padding: '12px 30px',
    backgroundColor: '#28a745',
    color: 'white',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    textDecoration: 'none'
  }
};
