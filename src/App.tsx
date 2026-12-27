import PortfolioLayout from './components/PortfolioLayout';
import Peerctx from './pages/Peerctx';
import { portfolioRoute } from './lib/language';
import GemeenteInfo from './pages/GemeenteInfo';
import Index from './pages/Index';
import NotFound from './pages/NotFound';

// Each route is a separate document on GitHub Pages.
export default function App({ path }: { path: string }) {
  const route = portfolioRoute(path);
  if (route) {
    return (
      <PortfolioLayout {...route}>
        {route.page === 'peerctx' ? <Peerctx /> : <Index />}
      </PortfolioLayout>
    );
  }
  if (path === '/gemeente-info-vragenlijst' || path === '/gemeente-info-vragenlijst.html') {
    return <GemeenteInfo />;
  }
  return <NotFound />;
}
