import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-[var(--color-surface-dark)] border-t border-[var(--color-gold-500)]/20 text-gray-300 py-16 mt-0 w-full relative overflow-hidden">
      {/* Decorative subtle pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="md:col-span-1 pr-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-14 w-14 rounded-full overflow-hidden border border-[var(--color-gold-500)] shadow-sm inline-flex bg-black">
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
              <span className="text-2xl font-serif font-bold text-[var(--color-gold-400)] leading-none tracking-tight">Umar Khayam</span>
              <span className="text-[10px] text-gray-400 font-medium tracking-[0.2em] uppercase mt-1">Restaurant</span>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed font-light">Authentic Desi Flavors. Serving the best quality food cooked to perfection and styled with grace.</p>
        </div>
        <div>
          <h4 className="text-lg font-serif font-semibold text-white mb-6">Links</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><Link to="/" className="hover:text-[var(--color-gold-400)] transition-colors">{t('home')}</Link></li>
            <li><Link to="/menu" className="hover:text-[var(--color-gold-400)] transition-colors">{t('menu')}</Link></li>
            <li><Link to="/reservation" className="hover:text-[var(--color-gold-400)] transition-colors">{t('reservation')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-serif font-semibold text-white mb-6">Support</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><Link to="/contact" className="hover:text-[var(--color-gold-400)] transition-colors">{t('contact')}</Link></li>
            <li><Link to="/dashboard" className="hover:text-[var(--color-gold-400)] transition-colors">{t('dashboard')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-serif font-semibold text-white mb-6">Contact Us</h4>
          <ul className="space-y-3 text-sm font-light text-gray-400">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold-500)]/60"></span>
              123 Food Street, Lahore
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold-500)]/60"></span>
              +92 300 1234567
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold-500)]/60"></span>
              info@umarkhayam.com
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-[var(--color-gold-500)]/10 text-sm text-center text-gray-500 font-light relative z-10">
        &copy; {new Date().getFullYear()} Umar Khayam Restaurant. All rights reserved.
      </div>
    </footer>
  );
}
