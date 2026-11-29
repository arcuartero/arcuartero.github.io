import Index from './pages/Index';
import NotFound from './pages/NotFound';
import ServicePage from './pages/ServicePage';
import LegalPage from './pages/LegalPage';
import GuidesPage from './pages/GuidesPage';
import GuidePage from './pages/GuidePage';
import CalculatorPage from './pages/CalculatorPage';
import WhatsAppButton from './components/WhatsAppButton';
import { isGuidePage, isLegalPage, isServicePage, type PageKey } from './site';

// Every page is prerendered to its own HTML file (scripts/prerender.mjs), so no client-side router is needed.
const PageView = ({ page }: { page: PageKey | null }) => {
  if (page === null) return <NotFound />;
  if (page === 'home') return <Index />;
  if (page === 'guides') return <GuidesPage />;
  if (page === 'calculator') return <CalculatorPage />;
  if (isServicePage(page)) return <ServicePage service={page} />;
  if (isGuidePage(page)) return <GuidePage guide={page} />;
  if (isLegalPage(page)) return <LegalPage doc={page} />;
  return <NotFound />;
};

const App = ({ page }: { page: PageKey | null }) => (
  <>
    <PageView page={page} />
    {page !== null && <WhatsAppButton />}
  </>
);

export default App;
