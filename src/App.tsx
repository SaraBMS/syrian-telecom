import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LocaleLayout } from './components/Layout';
import { DEFAULT_LOCALE } from './i18n/locale';
import Home from './pages/Home';

// Internal pages are split so the home page ships as little JS as possible.
const Internet = lazy(() => import('./pages/Internet'));
const FiberNet = lazy(() => import('./pages/FiberNet'));
const TierPage = lazy(() => import('./pages/TierPage'));
const Compare = lazy(() => import('./pages/Compare'));
const Adsl = lazy(() => import('./pages/Adsl'));
const Availability = lazy(() => import('./pages/Availability'));
const FixedLine = lazy(() => import('./pages/FixedLine'));
const Business = lazy(() => import('./pages/Business'));
const EServices = lazy(() => import('./pages/EServices'));
const BillInquiry = lazy(() => import('./pages/BillInquiry'));
const TarassulPorts = lazy(() => import('./pages/TarassulPorts'));
const Support = lazy(() => import('./pages/Support'));
const Complaint = lazy(() => import('./pages/Complaint'));
const Track = lazy(() => import('./pages/Track'));
const Centers = lazy(() => import('./pages/Centers'));
const Faq = lazy(() => import('./pages/Faq'));
const News = lazy(() => import('./pages/News'));
const NewsArticle = lazy(() => import('./pages/NewsArticle'));
const About = lazy(() => import('./pages/About'));
const Account = lazy(() => import('./pages/Account'));
const NotFound = lazy(() => import('./pages/NotFound'));
const SectionPage = lazy(() => import('./pages/SectionPage'));
const Numbers = lazy(() => import('./pages/Numbers'));
const CitizenCentre = lazy(() => import('./pages/CitizenCentre'));

const page = (el: ReactNode) => <Suspense fallback={<div className="page-loading" aria-busy="true" />}>{el}</Suspense>;

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to={`/${DEFAULT_LOCALE}`} replace /> },
  {
    path: '/:lang',
    element: <LocaleLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'internet', element: page(<Internet />) },
      { path: 'internet/fibernet', element: page(<FiberNet />) },
      { path: 'internet/fibernet/:tier', element: page(<TierPage />) },
      { path: 'internet/compare', element: page(<Compare />) },
      { path: 'internet/adsl', element: page(<Adsl />) },
      { path: 'availability', element: page(<Availability />) },
      { path: 'fixed-line', element: page(<FixedLine />) },
      { path: 'business', element: page(<Business />) },
      { path: 'e-services', element: page(<EServices />) },
      { path: 'e-services/bill', element: page(<BillInquiry />) },
      { path: 'e-services/tarassul-ports', element: page(<TarassulPorts />) },
      { path: 'support', element: page(<Support />) },
      { path: 'support/complaint', element: page(<Complaint />) },
      // official-IA pages whose content comes in the tab-by-tab phase
      { path: 'support/numbers', element: page(<Numbers />) },
      { path: 'it-services', element: page(<SectionPage />) },
      { path: 'citizen-centre', element: page(<CitizenCentre />) },
      { path: 'support/track', element: page(<Track />) },
      { path: 'support/centers', element: page(<Centers />) },
      { path: 'support/faq', element: page(<Faq />) },
      { path: 'news', element: page(<News />) },
      { path: 'news/:id', element: page(<NewsArticle />) },
      { path: 'about', element: page(<About />) },
      { path: 'account', element: page(<Account />) },
      { path: '*', element: page(<NotFound />) },
    ],
  },
], {
  // served from /<repo-name>/ on GitHub Pages
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
});
