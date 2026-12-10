import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GalleryPage } from './GalleryPage.component';
import { applyCssVars, themeVars } from './shared/theme';
import './page.styles.css';

applyCssVars(themeVars());

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <StrictMode>
      <GalleryPage />
    </StrictMode>,
  );
}
