import { Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import Index from './pages/Index';
import NotFound from './pages/NotFound';
import ServicePage from './pages/ServicePage';
import LegalPage from './pages/LegalPage';
import { LANGUAGES } from './contexts/LanguageContext';
import { LEGAL_PAGES, pagePath, SERVICE_PAGES } from './site';

function App() {
  return (
    <>
      <Routes>
        {LANGUAGES.map((language) => [
          <Route key={`${language}-home`} path={pagePath('home', language)} element={<Index />} />,
          ...SERVICE_PAGES.map((service) => (
            <Route key={`${language}-${service}`} path={pagePath(service, language)} element={<ServicePage service={service} />} />
          )),
          ...LEGAL_PAGES.map((doc) => (
            <Route key={`${language}-${doc}`} path={pagePath(doc, language)} element={<LegalPage doc={doc} />} />
          )),
        ])}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
