import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Tier 1 Google Maps Platform quota & auth listener
(window as unknown as Record<string, unknown>).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origError = console.error;
console.error = (...args: unknown[]) => {
  origError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

const root = document.getElementById('root')!;
if (root.dataset.prerendered === 'true') {
  // Let the static HTML paint before React initializes animations and listeners.
  // Hydration runs in the next task; no network or artificial timer delay.
  requestAnimationFrame(() => {
    setTimeout(() => hydrateRoot(root, <App />), 0);
  });
} else {
  createRoot(root).render(<App />);
}
