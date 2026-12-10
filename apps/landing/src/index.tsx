import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LandingPage } from './LandingPage.component';
import { applyCssVars, moodVars, tokenVars } from './shared/theme';
import './page.styles.css';

applyCssVars(tokenVars());
applyCssVars(moodVars(0));

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <StrictMode>
      <LandingPage />
    </StrictMode>,
  );
}
