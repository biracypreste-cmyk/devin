
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// hls.js local (evita bloqueio por Tracking Prevention e funciona offline)
import Hls from 'hls.js';

// mantém compatibilidade com o código que usa window.Hls
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).Hls = Hls;

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// PWA: registra Service Worker (produção)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // sem crash se o SW falhar
    });
  });
}
