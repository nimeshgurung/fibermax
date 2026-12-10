import type { ReactNode } from 'react';
import { StatusBar } from './StatusBar.component';
import './phone.styles.css';

type PhoneProps = { tone: 'dark' | 'light'; label: string; children: ReactNode };

export function Phone({ tone, label, children }: PhoneProps) {
  return (
    <div className="phone" role="group" aria-label={label}>
      <span className="phone__body" />
      <span className="phone__key phone__key--action" />
      <span className="phone__key phone__key--up" />
      <span className="phone__key phone__key--down" />
      <span className="phone__key phone__key--power" />
      <div className={`phone__screen phone__screen--${tone}`}>
        {children}
        <StatusBar />
        <span className="phone__island" />
        <span className="phone__home" />
      </div>
    </div>
  );
}
