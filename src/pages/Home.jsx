/**
 * Página Home - Página de inicio del portafolio
 * 
 * Responsabilidad Única (S de SOLID): 
 * Esta página solo se encarga de mostrar la información personal de bienvenida
 * 
 * Todos los datos están separados para facilitar su mantenimiento
 */

import "../styles/home.css";

/**
 * Datos personales - Separados para facilitar actualización
 * Esto permite cambiar la información sin tocar el componente
 */
const datosPersonales = {
  nombre: "Tu Nombre",
  descripcion: "Desarrollador web con pasión por el frontend y el diseño limpio. Me encanta crear interfaces simples, rápidas y funcionales utilizando las últimas tecnologías.",
  imagenPerfil: "https://via.placeholder.com/150",
  redesSociales: [
    { nombre: "LinkedIn", url: "https://linkedin.com", icono: "💼" },
    { nombre: "GitHub", url: "https://github.com", icono: "💻" },
    { nombre: "Twitter", url: "https://twitter.com", icono: "🐦" }
  ]
};

/**
 * Componente Home
 * Muestra la página de inicio con información personal
 * 
 * @returns {JSX.Element} Página de inicio
 */
export default function Home() {
  return (
    <main className="container mt-lg">
      <section className="home-section">
        {/* Título de bienvenida con nombre destacado */}
        <h2>
          ¡Hola! Soy{" "}
          <span className="highlight">
            {datosPersonales.nombre}
          </span>
        </h2>
        
        {/* Descripción personal */}
        <p>{datosPersonales.descripcion}</p>
        
        {/* Imagen de perfil */}
        <img
          src={datosPersonales.imagenPerfil}
          alt={`Foto de perfil de ${datosPersonales.nombre}`}
          className="profile-image"
          width="150"
          height="150"
          loading="lazy"
        />
        
        {/* Enlaces a redes sociales */}
        <div className="social-links">
          <p>Encuéntrame en:</p>
          <div>
            {datosPersonales.redesSociales.map((red, index) => (
              <a 
                key={index}
                href={red.url} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label={`Visitar perfil de ${red.nombre}`}
              >
                <span role="img" aria-label={red.nombre}>
                  {red.icono}
                </span>{" "}
                {red.nombre}
              </a>
            ))}
          </div>
        </div>

        {/* Sección adicional sobre habilidades */}
        <div style={styles.skillsSection}>
          <h3 style={styles.skillsTitle}>Tecnologías que uso:</h3>
          <ul style={styles.skillsList}>
            <li>⚛️ React & Vite</li>
            <li>🎨 CSS & Diseño Responsivo</li>
            <li>📱 Desarrollo Web Moderno</li>
            <li>🚀 Optimización de Rendimiento</li>
          </ul>
        </div>
      </section>
    </main>
  );
}

/**
 * Estilos adicionales específicos del componente
 */
const styles = {
  skillsSection: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    borderLeft: '4px solid #28a745'
  },
  skillsTitle: {
    color: '#333',
    marginBottom: '15px',
    fontSize: '1.3rem'
  },
  skillsList: {
    listStyle: 'none',
    padding: 0,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '10px'
  }
};
