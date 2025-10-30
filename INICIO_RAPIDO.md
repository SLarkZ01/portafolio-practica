# 🚀 Guía de Inicio Rápido

## ✅ Estado del Proyecto

¡Tu proyecto está completamente configurado y listo para usar! 

## 📦 Pasos Completados

- ✅ Estructura de carpetas creada
- ✅ Componentes React implementados con SOLID
- ✅ Estilos CSS con variables y responsive design
- ✅ React Router configurado
- ✅ PropTypes instalado y configurado
- ✅ Hooks personalizados creados
- ✅ Utilidades y constantes organizadas
- ✅ Código comentado en español
- ✅ Servidor de desarrollo iniciado

## 🎯 Siguiente Pasos

### 1. Personaliza tu información

**Archivo: `src/pages/Home.jsx`**
```javascript
const datosPersonales = {
  nombre: "Tu Nombre Real",  // ← Cambia esto
  descripcion: "Tu descripción...",  // ← Y esto
  imagenPerfil: "URL_de_tu_foto",  // ← Tu foto
  redesSociales: [
    { nombre: "LinkedIn", url: "https://linkedin.com/in/tu-usuario", icono: "💼" },
    { nombre: "GitHub", url: "https://github.com/tu-usuario", icono: "💻" },
    // ...
  ]
};
```

### 2. Agrega tus proyectos reales

**Archivo: `src/pages/Proyectos.jsx`**
```javascript
const proyectosData = [
  {
    id: 1,
    titulo: "Nombre de tu proyecto real",
    descripcion: "Descripción completa...",
    enlace: "https://github.com/tu-usuario/proyecto",
    tecnologias: ["React", "Node.js", "etc"]
  },
  // Agrega más proyectos...
];
```

### 3. Personaliza los colores

**Archivo: `src/styles/global.css`**
```css
:root {
  --color-primary: #007bff;  /* ← Cambia a tu color favorito */
  --color-primary-dark: #0056b3;
  /* ...más variables */
}
```

### 4. Cambia el título de la página

**Archivo: `index.html`**
```html
<title>Tu Nombre - Portafolio</title>
```

## 🎨 Personalización Avanzada

### Agregar una nueva página (ej: Contacto)

1. **Crear el componente** en `src/pages/Contacto.jsx`:
```javascript
export default function Contacto() {
  return (
    <main className="container mt-lg">
      <h2>Contacto</h2>
      {/* Tu contenido aquí */}
    </main>
  );
}
```

2. **Agregar la ruta** en `src/App.jsx`:
```javascript
import Contacto from "./pages/Contacto";

// En las rutas:
<Route path="/contacto" element={<Contacto />} />
```

3. **Agregar al menú** en `src/components/Header.jsx`:
```javascript
const navigationLinks = [
  { path: "/", label: "Inicio" },
  { path: "/proyectos", label: "Proyectos" },
  { path: "/contacto", label: "Contacto" }  // ← Agregar aquí
];
```

## 🖼️ Agregar tu foto de perfil

### Opción 1: URL externa
```javascript
imagenPerfil: "https://i.imgur.com/tu-imagen.jpg"
```

### Opción 2: Imagen local
1. Coloca tu imagen en `src/assets/perfil.jpg`
2. Importa en `Home.jsx`:
```javascript
import imagenPerfil from '../assets/perfil.jpg';

// Usa en el componente:
imagenPerfil: imagenPerfil
```

## 📱 Ver tu sitio

Tu servidor de desarrollo está corriendo en:
**http://localhost:5173**

Los cambios se actualizan automáticamente al guardar los archivos.

## 🌐 Publicar en Internet

### Opción 1: Vercel (Recomendado)
```bash
npm install -g vercel
npm run build
vercel
```

### Opción 2: Netlify
1. Ejecuta `npm run build`
2. Ve a [netlify.com](https://netlify.com)
3. Arrastra la carpeta `dist` al sitio

### Opción 3: GitHub Pages
1. Instala: `npm install -D gh-pages`
2. En `package.json` agrega:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```
3. Ejecuta: `npm run deploy`

## 🔧 Comandos Útiles

```bash
# Iniciar desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build
npm run preview

# Verificar código
npm run lint
```

## 📚 Recursos de Aprendizaje

- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **React Router**: https://reactrouter.com
- **CSS Grid**: https://css-tricks.com/snippets/css/complete-guide-grid/

## 🎓 Buenas Prácticas Implementadas

1. ✅ **SOLID Principles** - Código mantenible y escalable
2. ✅ **Componentes Reutilizables** - DRY (Don't Repeat Yourself)
3. ✅ **PropTypes** - Validación de tipos en desarrollo
4. ✅ **Comentarios en Español** - Código autodocumentado
5. ✅ **Accesibilidad** - ARIA labels y semántica HTML
6. ✅ **Responsive Design** - Mobile-first approach
7. ✅ **Performance** - Lazy loading y optimizaciones
8. ✅ **Separación de Responsabilidades** - Estructura clara

## 🆘 Solución de Problemas

### El servidor no inicia
```bash
# Reinstala las dependencias
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Error de rutas
Asegúrate de que `react-router-dom` esté instalado:
```bash
npm install react-router-dom
```

### Estilos no se aplican
Verifica que los archivos CSS estén importados correctamente en los componentes.

## 📞 Siguientes Pasos Recomendados

1. [ ] Personalizar información personal
2. [ ] Agregar proyectos reales
3. [ ] Cambiar colores al gusto
4. [ ] Agregar tu foto
5. [ ] Crear página de contacto
6. [ ] Publicar en Vercel/Netlify
7. [ ] Compartir con el mundo 🌍

---

¡Felicidades! Tu portafolio está listo para impresionar. 🎉
