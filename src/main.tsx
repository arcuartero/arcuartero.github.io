import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { LanguageProvider, languageFromPath } from './contexts/LanguageContext';

const container = document.getElementById('root')!;
const language = languageFromPath(window.location.pathname);

const app = (
  <React.StrictMode>
    <LanguageProvider language={language}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LanguageProvider>
  </React.StrictMode>
);

// Pages are prerendered at build time (scripts/prerender.mjs); hydrate them when present.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
