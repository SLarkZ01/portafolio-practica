/**
 * Hooks personalizados de React
 * 
 * Este archivo contiene hooks reutilizables que encapsulan lógica común
 * Siguiendo las mejores prácticas de React
 */

import { useState, useEffect } from 'react';

/**
 * Hook para detectar el tamaño de la ventana
 * Útil para implementar diseño responsivo dinámico
 * 
 * @returns {Object} Objeto con el ancho y alto de la ventana
 */
export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    // Función para actualizar el tamaño
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    // Agregar listener
    window.addEventListener('resize', handleResize);

    // Cleanup: remover listener al desmontar
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
};

/**
 * Hook para detectar si un elemento está visible en la pantalla
 * Útil para lazy loading y animaciones
 * 
 * @param {Object} ref - Referencia del elemento a observar
 * @returns {boolean} True si el elemento está visible
 */
export const useInView = (ref) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(ref.current);

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref]);

  return isInView;
};

/**
 * Hook para manejar localStorage de forma reactiva
 * 
 * @param {string} key - Clave del localStorage
 * @param {any} initialValue - Valor inicial
 * @returns {Array} [valor, función para actualizar]
 */
export const useLocalStorage = (key, initialValue) => {
  // Estado para almacenar el valor
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  // Función para actualizar el valor
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};

/**
 * Hook para hacer debounce de un valor
 * Útil para búsquedas y operaciones costosas
 * 
 * @param {any} value - Valor a hacer debounce
 * @param {number} delay - Tiempo de espera en ms
 * @returns {any} Valor con debounce aplicado
 */
export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};
