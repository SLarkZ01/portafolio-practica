/**
 * Componente Footer - Pie de página de la aplicación
 * 
 * Responsabilidad Única (S de SOLID): 
 * Este componente solo se encarga de mostrar el pie de página
 * 
 * Puede recibir props para personalizar el año o el texto
 */

import PropTypes from 'prop-types';

/**
 * Componente Footer
 * @param {Object} props - Propiedades del componente
 * @param {number} props.year - Año a mostrar en el copyright
 * @param {string} props.author - Nombre del autor/propietario
 * @returns {JSX.Element} Pie de página de la aplicación
 */
export default function Footer({ year = new Date().getFullYear(), author = "Mi Portafolio" }) {
  return (
    <footer>
      <div className="container">
        <p style={styles.text}>
          © {year} {author} - Todos los derechos reservados.
        </p>
        {/* Información adicional opcional */}
        <p style={styles.subText}>
          Desarrollado con React + Vite
        </p>
      </div>
    </footer>
  );
}

/**
 * Estilos del componente
 */
const styles = {
  text: {
    margin: '5px 0',
    fontSize: '0.95rem'
  },
  subText: {
    margin: '5px 0',
    fontSize: '0.85rem',
    opacity: 0.8
  }
};

/**
 * Validación de tipos para las props
 * Esto ayuda a detectar errores durante el desarrollo
 */
Footer.propTypes = {
  year: PropTypes.number,
  author: PropTypes.string
};
