import { BrowserRouter, Route, Routes } from 'react-router-dom';
import GemeenteInfo from './pages/GemeenteInfo';
import Index from './pages/Index';
import NotFound from './pages/NotFound';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/gemeente-info-vragenlijst" element={<GemeenteInfo />} />
      <Route path="/gemeente-info-vragenlijst.html" element={<GemeenteInfo />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
