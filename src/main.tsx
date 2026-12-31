import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { startAnalytics } from './lib/analytics';
import { isComputerHelp, portfolioLanguage } from './lib/language';
import './index.css';

const root = document.getElementById('root')!;
const path = window.location.pathname;
const app = <App path={path} />;

if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  // The dev server and survey use the client-only entry point.
  document.documentElement.lang = portfolioLanguage(path) ?? (isComputerHelp(path) ? 'nl' : undefined) ?? document.documentElement.lang;
  createRoot(root).render(app);
}
startAnalytics();
