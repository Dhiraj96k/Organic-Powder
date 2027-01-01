import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import LandingPage from './pages/LandingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductDetailMobilePage from './pages/ProductDetailMobilePage';
import CartDrawer from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import ProductModal from './components/ProductModal';
import InfoModal from './components/InfoModal';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/product" element={<Navigate to="/product/moringa" replace />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/mobile/product" element={<Navigate to="/mobile/product/moringa" replace />} />
          <Route path="/mobile/product/:id" element={<ProductDetailMobilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CartDrawer />
        <SearchModal />
        <ProductModal />
        <InfoModal />
      </BrowserRouter>
    </StoreProvider>
  );
}
