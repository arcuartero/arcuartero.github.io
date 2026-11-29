import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { LanguageProvider, languageFromPath } from './contexts/LanguageContext';
import { pageFromPath } from './site';

const container = document.getElementById('root')!;
const { pathname } = window.location;
const language = languageFromPath(pathname);
const page = pageFromPath(pathname);

const app = (
  <React.StrictMode>
    <LanguageProvider language={language} page={page}>
      <App page={page} />
    </LanguageProvider>
  </React.StrictMode>
);

// Pages are prerendered at build time (scripts/prerender.mjs); hydrate them when present.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
