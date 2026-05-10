import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Delicious food" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-in slide-in-from-bottom duration-700">
            {t('hero_title')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 animate-in slide-in-from-bottom duration-700 delay-150">
            {t('hero_subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom duration-700 delay-300">
            <Link 
              to="/menu" 
              className="px-8 py-4 bg-gradient-to-r from-[var(--color-gold-600)] via-[var(--color-gold-400)] to-[var(--color-gold-600)] text-gray-900 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:brightness-110 transform hover:-translate-y-0.5"
            >
              {t('order_now')}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/reservation" 
              className="px-8 py-4 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-[var(--color-gold-500)]/40 text-[var(--color-gold-400)] rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
            >
              {t('book_table')}
              <CalendarDays className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto w-full relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="text-center mb-12 relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-[var(--color-gold-400)] mb-4 tracking-wide">Today's Specials</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">Discover our chef's hand-picked selection of the most authentic and flavorful dishes for today.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {[
              { id: 1, name: 'Special Chicken Karahi', price: 'Rs 1,500', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800', desc: 'Traditional Peshawari style chicken karahi cooked in fresh tomatoes and green chilies.' },
              { id: 2, name: 'Mutton Tikka Platter', price: 'Rs 2,200', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800', desc: 'Tender mutton pieces marinated in special spices and grilled over aromatic charcoal.' },
              { id: 3, name: 'Umar Khayam Special Platter', price: 'Rs 3,500', img: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&q=80&w=800', desc: 'A royal combination of our best BBQ items served with fresh naan and mint chutney.' }
            ].map((item) => (
              <div key={item.id} className="bg-[var(--color-surface-dark)] rounded-3xl overflow-hidden shadow-2xl transition-all border border-gray-800 hover:border-[var(--color-gold-500)]/40 flex flex-col group">
                <div className="h-56 bg-black overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-dark)] to-transparent z-10"></div>
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80" />
                </div>
                <div className="p-8 flex flex-col flex-grow relative z-20 -mt-8">
                  <div className="flex justify-between items-start mb-3 gap-4">
                    <h3 className="font-serif text-2xl text-white tracking-wide">{item.name}</h3>
                    <span className="text-[var(--color-gold-400)] font-bold shrink-0 text-lg">{item.price}</span>
                  </div>
                  <p className="text-gray-400 mb-6 text-sm flex-grow font-light leading-relaxed">{item.desc}</p>
                  <Link to="/menu" className="block w-full text-center py-3 bg-black border border-[var(--color-gold-500)]/30 text-[var(--color-gold-400)] font-medium rounded-xl hover:bg-[var(--color-gold-600)] hover:text-black hover:border-[var(--color-gold-600)] transition-colors">
                    Order Now
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
