import { useTranslation } from 'react-i18next';
import { useState } from 'react';

const IMAGES = [
  { id: 1, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80', alt: 'Restaurant Interior', category: 'Ambiance' },
  { id: 2, src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80', alt: 'Delicious Mutton Tikka', category: 'Food' },
  { id: 3, src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80', alt: 'Fresh Karahi', category: 'Food' },
  { id: 4, src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80', alt: 'Our Master Chefs', category: 'Kitchen' },
  { id: 5, src: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&q=80', alt: 'Special Dish', category: 'Food' },
  { id: 6, src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80', alt: 'Dining Area', category: 'Ambiance' },
];

const CATEGORIES = ['All', 'Food', 'Ambiance', 'Kitchen'];

export default function Gallery() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? IMAGES 
    : IMAGES.filter(img => img.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-gold-400)] mb-4 tracking-wide">{t('gallery')}</h1>
        <p className="text-gray-400 max-w-2xl mx-auto font-light">
          Take a look at our authentic dishes, comfortable dining atmosphere, and state-of-the-art kitchen.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2.5 rounded-full font-medium transition-colors ${
              activeCategory === category 
                ? 'bg-[var(--color-gold-500)]/20 border border-[var(--color-gold-500)] text-[var(--color-gold-400)]' 
                : 'bg-[var(--color-surface-dark)] border border-gray-800 text-gray-400 hover:border-[var(--color-gold-500)]/50 hover:text-[var(--color-gold-400)]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredImages.map((image) => (
          <div key={image.id} className="group relative overflow-hidden rounded-2xl aspect-square bg-[var(--color-surface-dark)] border border-gray-800 shadow-xl">
            <img 
              src={image.src} 
              alt={image.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8 border border-[var(--color-gold-500)]/0 group-hover:border-[var(--color-gold-500)]/50 rounded-2xl">
              <span className="text-[var(--color-gold-400)] font-serif font-medium text-xl tracking-wide">{image.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
