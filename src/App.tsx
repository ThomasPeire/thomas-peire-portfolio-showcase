import { isComputerHelp, portfolioLanguage } from './lib/language';
import ComputerHelp from './pages/ComputerHelp';
import GemeenteInfo from './pages/GemeenteInfo';
import Index from './pages/Index';
import NotFound from './pages/NotFound';

// Each route is a separate document on GitHub Pages.
export default function App({ path }: { path: string }) {
  const language = portfolioLanguage(path);
  if (language) return <Index language={language} />;
  if (isComputerHelp(path)) return <ComputerHelp />;
  if (path === '/gemeente-info-vragenlijst' || path === '/gemeente-info-vragenlijst.html') {
    return <GemeenteInfo />;
  }
  return <NotFound />;
}
