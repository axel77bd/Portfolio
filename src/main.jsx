import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Cache l'écran de chargement une fois la page prête (au moins 0,8 s pour voir l'animation)
const debut = performance.now();
const cacherLoader = () => {
  const reste = Math.max(0, 800 - (performance.now() - debut));
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader?.classList.add('hidden');
    setTimeout(() => loader?.remove(), 600); // retiré après le fondu
  }, reste);
};
if (document.readyState === 'complete') cacherLoader();
else window.addEventListener('load', cacherLoader, { once: true });
