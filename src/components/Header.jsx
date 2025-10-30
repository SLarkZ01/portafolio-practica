/**
 * Componente Header - Encabezado de la aplicación
 * 
 * Responsabilidad Única (S de SOLID): 
 * Este componente solo se encarga de mostrar el encabezado y la navegación principal
 * 
 * Principio Abierto/Cerrado (O de SOLID):
 * Puede extenderse para agregar más enlaces sin modificar el código base
 */

import { Link } from "react-router-dom";
import PropTypes from 'prop-types';

/**
 * Datos de navegación - Separados para facilitar mantenimiento
 * Esto permite agregar o modificar enlaces sin tocar el componente
 */
const navigationLinks = [
  { path: "/", label: "Inicio" },
  { path: "/proyectos", label: "Proyectos" }
];

/**
 * Componente Header
 * @returns {JSX.Element} Encabezado de la aplicación con navegación
 */
export default function Header() {
  return (
    <header>
      <div className="container">
        <nav style={styles.nav}>
          {/* Título principal del portafolio */}
          <h1 style={styles.title}>Mi Portafolio</h1>
          
          {/* Lista de navegación */}
          <ul style={styles.navList}>
            {navigationLinks.map((link) => (
              <li key={link.path} style={styles.navItem}>
                <Link 
                  to={link.path} 
                  style={styles.navLink}
                  className="nav-link"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

/**
 * Estilos inline del componente
 * Se mantienen separados para facilitar la lectura y mantenimiento
 */
const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '15px'
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    margin: 0
  },
  navList: {
    display: 'flex',
    listStyle: 'none',
    gap: '20px',
    margin: 0,
    padding: 0
  },
  navItem: {
    margin: 0
  },
  navLink: {
    color: 'white',
    fontSize: '1rem',
    fontWeight: '500',
    padding: '8px 16px',
    borderRadius: '4px',
    transition: 'background-color 0.3s ease'
  }
};

// Validación de props (buena práctica en React)
Header.propTypes = {};
