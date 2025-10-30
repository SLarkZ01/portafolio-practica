# 📚 Documentación de Arquitectura

## Principios SOLID Aplicados

### 1. Single Responsibility Principle (SRP) - Responsabilidad Única

Cada componente tiene una única razón para cambiar:

- **Header.jsx**: Solo maneja la navegación
- **Footer.jsx**: Solo muestra el pie de página
- **CardProyecto.jsx**: Solo renderiza una tarjeta de proyecto
- **Home.jsx**: Solo muestra la página de inicio
- **Proyectos.jsx**: Solo lista los proyectos

### 2. Open/Closed Principle (OCP) - Abierto/Cerrado

Los componentes están abiertos para extensión pero cerrados para modificación:

```javascript
// ✅ Buena práctica: Los enlaces se pueden agregar sin modificar el componente
const navigationLinks = [
  { path: "/", label: "Inicio" },
  { path: "/proyectos", label: "Proyectos" }
  // Simplemente agregar aquí nuevos enlaces
];
```

### 3. Liskov Substitution Principle (LSP) - Sustitución de Liskov

Los componentes pueden ser reemplazados por variantes sin romper la aplicación:

```javascript
// Footer puede recibir diferentes props sin romper la funcionalidad
<Footer year={2024} author="Nombre Personalizado" />
<Footer /> // Usa valores por defecto
```

### 4. Interface Segregation Principle (ISP) - Segregación de Interfaces

Los componentes solo reciben las props que necesitan:

```javascript
// CardProyecto solo pide lo necesario
<CardProyecto 
  titulo="Proyecto" 
  descripcion="Descripción" 
  enlace="#"
/>
```

### 5. Dependency Inversion Principle (DIP) - Inversión de Dependencias

Los componentes dependen de abstracciones (props) no de implementaciones:

```javascript
// El componente no sabe de dónde vienen los datos
function CardProyecto({ titulo, descripcion }) {
  // Solo usa las abstracciones recibidas
}
```

## Buenas Prácticas de React

### 1. Separación de Responsabilidades

```
src/
├── components/     # Componentes reutilizables
├── pages/         # Páginas de la aplicación
├── styles/        # Estilos CSS
├── hooks/         # Hooks personalizados
├── utils/         # Funciones de utilidad
└── constants/     # Constantes de la aplicación
```

### 2. PropTypes para Validación

```javascript
CardProyecto.propTypes = {
  titulo: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired,
  enlace: PropTypes.string.isRequired
};
```

### 3. Código Comentado

Todos los componentes incluyen:
- Descripción del componente
- Parámetros y tipos
- Explicación de la lógica compleja

### 4. Accesibilidad (a11y)

```javascript
// Uso de ARIA labels
<a aria-label="Visitar perfil de LinkedIn">LinkedIn</a>

// Imágenes con alt descriptivos
<img alt="Foto de perfil de Juan Pérez" />
```

### 5. Optimización de Rendimiento

```javascript
// Lazy loading de imágenes
<img loading="lazy" />

// Keys únicas en listas
{proyectos.map((p) => <Card key={p.id} {...p} />)}
```

## Estructura de Datos

### Separación de Datos y Presentación

```javascript
// ✅ Datos separados del componente
const proyectosData = [
  { id: 1, titulo: "...", descripcion: "..." }
];

// El componente solo renderiza
export default function Proyectos() {
  return proyectosData.map(p => <Card {...p} />);
}
```

## Estilos CSS

### Variables CSS para Mantenibilidad

```css
:root {
  --color-primary: #007bff;
  --spacing-md: 20px;
  /* Fácil de cambiar en un solo lugar */
}
```

### Diseño Responsivo

```css
/* Mobile First */
.grid {
  grid-template-columns: 1fr;
}

/* Tablet y Desktop */
@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## Hooks Personalizados

Los hooks encapsulan lógica reutilizable:

- **useWindowSize**: Detecta el tamaño de la ventana
- **useLocalStorage**: Maneja localStorage reactivamente
- **useDebounce**: Implementa debounce para búsquedas
- **useInView**: Detecta visibilidad de elementos

## Extensibilidad

### Agregar una nueva página

1. Crear componente en `src/pages/NuevaPagina.jsx`
2. Agregar ruta en `App.jsx`:
```javascript
<Route path="/nueva" element={<NuevaPagina />} />
```
3. Agregar enlace en `Header.jsx` (array navigationLinks)

### Agregar un nuevo proyecto

Simplemente agregar un objeto al array en `Proyectos.jsx`:
```javascript
const proyectosData = [
  // ... proyectos existentes
  { 
    id: 5, 
    titulo: "Nuevo Proyecto", 
    descripcion: "...",
    enlace: "#",
    tecnologias: ["React"]
  }
];
```

## Testing (Preparado para)

La estructura está lista para agregar tests:

```javascript
// CardProyecto.test.jsx
import { render, screen } from '@testing-library/react';
import CardProyecto from './CardProyecto';

test('renders project title', () => {
  render(<CardProyecto titulo="Test" descripcion="..." enlace="#" />);
  expect(screen.getByText('Test')).toBeInTheDocument();
});
```

## Despliegue

El proyecto está optimizado para despliegue en:
- **Vercel**: `vercel`
- **Netlify**: `npm run build` + carpeta `dist`
- **GitHub Pages**: Configurar con `dist`

## Mejoras Futuras

- [ ] Agregar animaciones con Framer Motion
- [ ] Implementar tema oscuro/claro
- [ ] Agregar página de contacto con formulario
- [ ] Integrar con una API para proyectos dinámicos
- [ ] Agregar tests unitarios y e2e
- [ ] Implementar SSR con Next.js
- [ ] Agregar i18n para múltiples idiomas
