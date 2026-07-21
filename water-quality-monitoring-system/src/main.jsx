// src/main.jsx
import 'leaflet/dist/leaflet.css';  // <--- ADD THIS LINE AT THE VERY TOP
import './styles/global.css';       // <--- THIS MUST BE HERE!
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)