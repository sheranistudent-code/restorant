import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu as MenuIcon, User, Globe, LogOut, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { auth } from '../../lib/firebase';
import { signOut } from 'firebase/auth';
import { useState } from 'react';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { totalItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ur' : 'en';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ur' ? 'rtl' : 'ltr';
  };

  const handleSignOut = () => {
    signOut(auth);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[var(--color-gold-500)]/20 bg-[var(--color-surface-light)]/95 backdrop-blur shadow-sm">
      <div className="container mx-auto flex h-[72px] items-center justify-between px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-14 w-14 rounded-full overflow-hidden border border-[var(--color-gold-500)] shadow-sm">
            <img 
              src="/logo.png" 
              alt="Umar Khayam Logo" 
              className="h-full w-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null; 
                target.src = "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=200&h=200"; // Fallback aesthetic image until they upload
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-serif font-bold text-[var(--color-gold-600)] leading-none tracking-tight">Umar Khayam</span>
            <span className="text-[10px] text-gray-500 font-medium tracking-[0.2em] uppercase mt-1">Restaurant</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium text-gray-300 hover:text-[var(--color-gold-600)] transition-colors">{t('home')}</Link>
          <Link to="/menu" className="text-sm font-medium text-gray-300 hover:text-[var(--color-gold-600)] transition-colors">{t('menu')}</Link>
          <Link to="/reservation" className="text-sm font-medium text-gray-300 hover:text-[var(--color-gold-600)] transition-colors">{t('reservation')}</Link>
          <Link to="/gallery" className="text-sm font-medium text-gray-300 hover:text-[var(--color-gold-600)] transition-colors">{t('gallery')}</Link>
          <Link to="/contact" className="text-sm font-medium text-[var(--color-gold-600)] transition-colors">{t('contact')}</Link>
        </div>

        <div className="flex items-center space-x-4">
          <button onClick={toggleLanguage} className="flex items-center space-x-1 text-sm font-medium text-gray-300 hover:text-[var(--color-gold-600)] transition-colors">
             <Globe className="h-5 w-5" />
             <span className="hidden sm:inline">{i18n.language === 'en' ? 'اردو' : 'EN'}</span>
          </button>
          
          <Link to="/cart" className="relative p-2 hover:bg-[var(--color-gold-400)]/10 text-gray-300 hover:text-[var(--color-gold-600)] rounded-full transition-colors">
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-[var(--color-gold-600)] text-[10px] font-bold text-white flex items-center justify-center shadow-sm">
                {totalItems}
              </span>
            )}
          </Link>

          <Link to="/dashboard" className="hidden md:flex p-2 hover:bg-[var(--color-gold-400)]/10 text-gray-300 hover:text-[var(--color-gold-600)] rounded-full transition-colors" title="Profile">
            <User className="h-5 w-5" />
          </Link>
          
          <button onClick={handleSignOut} className="hidden md:flex items-center gap-2 px-4 py-2 bg-red-950/30 text-red-400 hover:bg-red-900/50 hover:text-red-300 rounded-xl transition-colors border border-red-900/50" title="Sign Out">
            <LogOut className="h-4 w-4" />
            <span className="text-sm font-medium">Log out</span>
          </button>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 hover:bg-[var(--color-gold-400)]/10 text-gray-300 rounded-full transition-colors">
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-[72px] left-0 w-full bg-[var(--color-surface-light)] border-b border-[var(--color-gold-500)]/20 shadow-lg py-4 px-4 flex flex-col space-y-4">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-[var(--color-gold-600)] font-medium p-2 block">{t('home')}</Link>
          <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-[var(--color-gold-600)] font-medium p-2 block">{t('menu')}</Link>
          <Link to="/reservation" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-[var(--color-gold-600)] font-medium p-2 block">{t('reservation')}</Link>
          <Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-[var(--color-gold-600)] font-medium p-2 block">{t('gallery')}</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-[var(--color-gold-600)] font-medium p-2 block">{t('contact')}</Link>
          
          <div className="h-px bg-gray-800 my-2"></div>
          
          <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 text-gray-300 hover:text-[var(--color-gold-600)] font-medium p-2 block">
            <User className="h-5 w-5" /> Dashboard
          </Link>
          
          <button onClick={handleSignOut} className="flex items-center gap-2 text-red-400 hover:text-red-300 font-medium p-2 w-full text-left">
            <LogOut className="h-5 w-5" /> Log out
          </button>
        </div>
      )}
    </nav>
  );
}
