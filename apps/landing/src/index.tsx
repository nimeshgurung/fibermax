import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LandingPage } from './LandingPage.component';
import { applyCssVars, startingVars } from './shared/theme';
import './page.styles.css';

applyCssVars(startingVars());

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <StrictMode>
      <LandingPage />
    </StrictMode>,
  );
}
