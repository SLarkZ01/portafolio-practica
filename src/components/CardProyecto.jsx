/**
 * Componente CardProyecto - Tarjeta para mostrar información de un proyecto
 * 
 * Responsabilidad Única (S de SOLID): 
 * Este componente solo se encarga de mostrar la información de UN proyecto
 * 
 * Principio de Inversión de Dependencias (D de SOLID):
 * El componente depende de abstracciones (props) no de implementaciones concretas
 */

import PropTypes from 'prop-types';

/**
 * Componente CardProyecto
 * Muestra la información de un proyecto individual en formato de tarjeta
 * 
 * @param {Object} props - Propiedades del componente
 * @param {string} props.titulo - Título del proyecto
 * @param {string} props.descripcion - Descripción breve del proyecto
 * @param {string} props.enlace - URL del proyecto
 * @param {string} [props.tecnologias] - Tecnologías utilizadas (opcional)
 * @returns {JSX.Element} Tarjeta de proyecto
 */
export default function CardProyecto({ 
  titulo, 
  descripcion, 
  enlace, 
  tecnologias = [] 
}) {
  /**
   * Maneja el evento de clic en el enlace
   * Se puede extender para agregar analytics o tracking
   */
  const handleClick = () => {
    // Aquí se podría agregar tracking de analytics
    console.log(`Navegando al proyecto: ${titulo}`);
  };

  return (
    <article className="card">
      {/* Título del proyecto */}
      <h3>{titulo}</h3>
      
      {/* Descripción del proyecto */}
      <p>{descripcion}</p>
      
      {/* Tecnologías utilizadas (si existen) */}
      {tecnologias.length > 0 && (
        <div style={styles.techContainer}>
          {tecnologias.map((tech, index) => (
            <span key={index} style={styles.techBadge}>
              {tech}
            </span>
          ))}
        </div>
      )}
      
      {/* Enlace al proyecto */}
      <a 
        href={enlace} 
        target="_blank" 
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label={`Ver más sobre ${titulo}`}
      >
        Ver más →
      </a>
    </article>
  );
}

/**
 * Estilos del componente
 */
const styles = {
  techContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '15px'
  },
  techBadge: {
    padding: '4px 10px',
    backgroundColor: '#e9ecef',
    color: '#495057',
    borderRadius: '12px',
    fontSize: '0.85rem',
    fontWeight: '500'
  }
};

/**
 * Validación de tipos para las props
 * Asegura que el componente reciba los datos correctos
 */
CardProyecto.propTypes = {
  titulo: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired,
  enlace: PropTypes.string.isRequired,
  tecnologias: PropTypes.arrayOf(PropTypes.string)
};

/**
 * Valores por defecto para props opcionales
 */
CardProyecto.defaultProps = {
  tecnologias: []
};
