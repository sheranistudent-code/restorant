import React from 'react';
import { useAuth } from './lib/AuthContext';
import Auth from './pages/Auth';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Reservation from './pages/Reservation';

export default function ProtectedApp() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-surface-dark)] flex items-center justify-center">
        <div className="text-[var(--color-gold-400)] animate-pulse font-serif text-2xl tracking-widest">
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="cart" element={<Cart />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="reservation" element={<Reservation />} />
        <Route path="*" element={<div className="p-20 text-center text-xl text-white">Coming Soon</div>} />
      </Route>
    </Routes>
  );
}
