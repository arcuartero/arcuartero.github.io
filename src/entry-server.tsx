import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { Language, LanguageProvider } from './contexts/LanguageContext';
import { PageKey, pagePath } from './site';

export { buildHead } from './seo';
export { LANGUAGES } from './contexts/LanguageContext';
export { PAGES, pagePath, pageUrl } from './site';

export const render = (page: PageKey, language: Language) =>
  renderToString(
    <React.StrictMode>
      <LanguageProvider language={language}>
        <StaticRouter location={pagePath(page, language)}>
          <App />
        </StaticRouter>
      </LanguageProvider>
    </React.StrictMode>
  );
