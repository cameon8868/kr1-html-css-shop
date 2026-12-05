import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

try {
  document.documentElement.dataset.theme =
    localStorage.getItem('shop-theme') === 'dark' ? 'dark' : 'light';
} catch (error) {
  console.warn('Не удалось загрузить сохранённую тему:', error);
  document.documentElement.dataset.theme = 'light';
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
