import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/gelasio/latin-400.css';
import '@fontsource/gelasio/latin-500.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './index.css';
import LinksPage from './LinksPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LinksPage />
  </StrictMode>,
);
