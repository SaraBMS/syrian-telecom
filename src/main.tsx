import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';

// Self-hosted fonts. Each @font-face carries a unicode-range, so browsers only
// download the Arabic / Latin subsets a page actually uses.
import '@fontsource-variable/alexandria';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';

import './styles/tokens.css';
import './styles/base.css';
import { router } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
