import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { Language, LanguageProvider, pathForLanguage } from './contexts/LanguageContext';

export { buildHead } from './seo';
export { LANGUAGES, pathForLanguage } from './contexts/LanguageContext';

export const render = (language: Language) =>
  renderToString(
    <React.StrictMode>
      <LanguageProvider language={language}>
        <StaticRouter location={pathForLanguage(language)}>
          <App />
        </StaticRouter>
      </LanguageProvider>
    </React.StrictMode>
  );
