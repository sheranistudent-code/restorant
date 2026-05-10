import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './lib/AuthContext';
import ProtectedApp from './ProtectedApp';
import './i18n';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <ProtectedApp />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  </StrictMode>
);

