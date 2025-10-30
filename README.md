# 🌟 Mi Portafolio Personal

Portafolio web personal desarrollado con **React**, **Vite** y **CSS** siguiendo las mejores prácticas de desarrollo y principios SOLID.

## 📋 Características

- ✅ Navegación entre páginas con React Router
- ✅ Componentes reutilizables y modulares
- ✅ Diseño responsivo y moderno
- ✅ Código comentado en español
- ✅ Principios SOLID aplicados
- ✅ Validación de props con PropTypes
- ✅ Optimización de rendimiento
- ✅ Accesibilidad web (ARIA labels)

## 🏗️ Estructura del Proyecto

```
mi-portafolio/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Header.jsx     # Encabezado de navegación
│   │   ├── Footer.jsx     # Pie de página
│   │   └── CardProyecto.jsx # Tarjeta de proyecto
│   ├── pages/             # Páginas de la aplicación
│   │   ├── Home.jsx       # Página de inicio
│   │   └── Proyectos.jsx  # Página de proyectos
│   ├── styles/            # Estilos CSS
│   │   ├── global.css     # Estilos globales
│   │   └── home.css       # Estilos específicos
│   ├── App.jsx            # Componente raíz
│   └── main.jsx           # Punto de entrada
├── index.html             # HTML principal
├── package.json           # Dependencias
└── vite.config.js         # Configuración de Vite
```

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js 18 o superior
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio** (o crear el proyecto):
```bash
npm create vite@latest mi-portafolio -- --template react
cd mi-portafolio
```

2. **Instalar dependencias**:
```bash
npm install
npm install react-router-dom prop-types
```

3. **Ejecutar en desarrollo**:
```bash
npm run dev
```

4. **Abrir en el navegador**:
```
http://localhost:5173
```

## 🏗️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la versión de producción
- `npm run lint` - Ejecuta el linter de código

## 🎨 Principios SOLID Aplicados

### S - Responsabilidad Única
Cada componente tiene una única responsabilidad bien definida:
- `Header`: Solo maneja la navegación
- `Footer`: Solo muestra información del pie de página
- `CardProyecto`: Solo renderiza una tarjeta de proyecto

### O - Abierto/Cerrado
Los componentes están abiertos para extensión pero cerrados para modificación:
- Se pueden agregar nuevos enlaces sin modificar `Header`
- Se pueden agregar nuevos proyectos sin modificar `CardProyecto`

### L - Sustitución de Liskov
Los componentes pueden ser reemplazados por sus variantes sin romper la aplicación.

### I - Segregación de Interfaces
Los componentes solo reciben las props que necesitan, sin propiedades innecesarias.

### D - Inversión de Dependencias
Los componentes dependen de abstracciones (props) no de implementaciones concretas.

## 🎯 Buenas Prácticas Implementadas

1. **Separación de responsabilidades**: Componentes, estilos y datos separados
2. **Código comentado**: Documentación en español para facilitar el entendimiento
3. **PropTypes**: Validación de tipos en tiempo de desarrollo
4. **Accesibilidad**: Uso de etiquetas semánticas y ARIA labels
5. **Optimización**: Lazy loading de imágenes y optimización de renders
6. **Diseño responsivo**: Mobile-first con CSS Grid y Flexbox
7. **Variables CSS**: Facilita personalización y mantenimiento

## 🎨 Personalización

### Cambiar colores
Edita las variables CSS en `src/styles/global.css`:

```css
:root {
  --color-primary: #007bff;
  --color-primary-dark: #0056b3;
  /* ... más variables */
}
```

### Agregar tus datos
Actualiza los objetos de datos en:
- `src/pages/Home.jsx` - Información personal
- `src/pages/Proyectos.jsx` - Lista de proyectos

## 📦 Despliegue

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Arrastra la carpeta 'dist' a Netlify
```

### GitHub Pages
```bash
npm run build
# Configura GitHub Pages para usar la carpeta 'dist'
```

## 🛠️ Tecnologías Utilizadas

- **React 19** - Biblioteca de interfaz de usuario
- **Vite 7** - Herramienta de construcción rápida
- **React Router DOM 7** - Enrutamiento de páginas
- **PropTypes** - Validación de tipos
- **CSS3** - Estilos y animaciones

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Autor

**Tu Nombre**
- LinkedIn: [tu-perfil](https://linkedin.com)
- GitHub: [@tu-usuario](https://github.com)

---

⭐ Si te gustó este proyecto, ¡dale una estrella!


## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
