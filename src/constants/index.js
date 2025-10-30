/**
 * Constantes de la aplicación
 * 
 * Este archivo centraliza todas las constantes para facilitar el mantenimiento
 * Siguiendo el principio DRY (Don't Repeat Yourself)
 */

/**
 * Rutas de navegación de la aplicación
 */
export const ROUTES = {
  HOME: '/',
  PROYECTOS: '/proyectos',
  CONTACTO: '/contacto'
};

/**
 * Información del autor/propietario del portafolio
 */
export const AUTHOR_INFO = {
  name: 'Tu Nombre',
  email: 'tu-email@example.com',
  year: new Date().getFullYear()
};

/**
 * Enlaces a redes sociales
 */
export const SOCIAL_LINKS = {
  LINKEDIN: 'https://linkedin.com',
  GITHUB: 'https://github.com',
  TWITTER: 'https://twitter.com'
};

/**
 * Configuración de la aplicación
 */
export const APP_CONFIG = {
  title: 'Mi Portafolio',
  description: 'Portafolio personal de desarrollo web',
  maxProjects: 10
};
