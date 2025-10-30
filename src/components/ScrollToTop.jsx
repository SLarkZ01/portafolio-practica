/**
 * Componente ScrollToTop - Botón para volver arriba
 * 
 * Responsabilidad Única (S de SOLID): 
 * Solo se encarga de detectar el scroll y mostrar/ocultar el botón
 * 
 * Este es un ejemplo de cómo extender la aplicación con nuevos componentes
 */

import { useState, useEffect } from 'react';

/**
 * Componente ScrollToTop
 * Muestra un botón flotante para volver al inicio de la página
 * 
 * @returns {JSX.Element|null} Botón o null si no debe mostrarse
 */
export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  /**
   * Efecto para detectar el scroll de la página
   * Muestra el botón cuando el usuario ha bajado más de 300px
   */
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Agregar listener de scroll
    window.addEventListener('scroll', toggleVisibility);

    // Cleanup: remover listener al desmontar
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  /**
   * Función para hacer scroll suave hacia arriba
   */
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Si no es visible, no renderizar nada
  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      style={styles.button}
      aria-label="Volver arriba"
      title="Volver arriba"
    >
      ↑
    </button>
  );
}

/**
 * Estilos del componente
 */
const styles = {
  button: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    transition: 'all 0.3s ease',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
};
