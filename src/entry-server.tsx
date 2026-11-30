import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { Language, LanguageProvider } from './contexts/LanguageContext';
import { PageKey } from './site';

export { buildHead } from './seo';
export { LANGUAGES } from './contexts/LanguageContext';
export { PAGES, pagePath, pageUrl, legacySpanishPath, DEFAULT_LANGUAGE } from './site';

export const render = (page: PageKey, language: Language) =>
  renderToString(
    <React.StrictMode>
      <LanguageProvider language={language} page={page}>
        <App page={page} />
      </LanguageProvider>
    </React.StrictMode>
  );
