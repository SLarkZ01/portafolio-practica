/**
 * Punto de entrada de la aplicación
 * 
 * Este archivo inicializa React y monta la aplicación en el DOM
 * StrictMode ayuda a identificar problemas potenciales durante el desarrollo
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Crear la raíz de React y renderizar la aplicación
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
