import { createContext } from 'react';
import type { ThemeControls } from './theme.types';

export const ThemeContext = createContext<ThemeControls | null>(null);
