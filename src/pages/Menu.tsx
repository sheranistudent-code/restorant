import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const MOCK_MENU = [
  { id: '1', name: 'Chicken Karahi', price: 1500, category: 'Karahi', description: 'Traditional Peshawari style chicken karahi with green chilies.', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80' },
  { id: '2', name: 'Mutton Tikka', price: 2200, category: 'BBQ', description: 'Tender mutton pieces marinated in special spices and grilled to perfection.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80' },
  { id: '3', name: 'Zinger Burger', price: 550, category: 'Fast Food', description: 'Crispy fried chicken breast in a soft bun with mayo and lettuce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80' },
];

export default function Menu() {
  const { t } = useTranslation();
  const { addToCart } = useCart();

  const handleAdd = (item: any) => {
    addToCart(item);
    toast.success(`Added ${item.name} to cart`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-gold-400)] mb-8 tracking-wide">{t('menu')}</h1>
      
      <div className="flex gap-4 mb-8 overflow-x-auto pb-4 scrollbar-hide">
        {['All', 'Karahi', 'BBQ', 'Fast Food', 'Desserts'].map((cat, i) => (
          <button key={cat} className={`px-6 py-2 rounded-full border ${i === 0 ? 'bg-[var(--color-gold-500)]/20 border-[var(--color-gold-500)] text-[var(--color-gold-400)]' : 'border-gray-800 text-gray-400 hover:border-[var(--color-gold-500)]/50 hover:text-[var(--color-gold-400)]'} whitespace-nowrap font-medium transition-colors`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_MENU.map(item => (
          <div key={item.id} className="bg-[var(--color-surface-dark)] rounded-2xl border border-gray-800 shadow-xl overflow-hidden flex flex-col group hover:border-[var(--color-gold-500)]/40 transition-all">
            <div className="h-48 relative overflow-hidden bg-black">
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-dark)] to-transparent z-10"></div>
              <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-[var(--color-gold-500)]/30 text-sm font-bold text-[var(--color-gold-400)] z-20">
                Rs {item.price}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow relative z-20 -mt-6">
              <div className="mb-2">
                <span className="text-xs font-semibold text-[var(--color-gold-600)] uppercase tracking-wider">{item.category}</span>
                <h3 className="text-xl font-serif text-white">{item.name}</h3>
              </div>
              <p className="text-gray-400 text-sm mb-6 flex-grow font-light leading-relaxed">{item.description}</p>
              <button 
                onClick={() => handleAdd(item)}
                className="w-full py-3 bg-gradient-to-r from-[var(--color-gold-600)] via-[var(--color-gold-400)] to-[var(--color-gold-600)] text-gray-900 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:brightness-110"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
