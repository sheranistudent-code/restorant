import { useTranslation } from 'react-i18next';
import { CalendarDays, Clock, Users, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function Reservation() {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call for booking validation
    setTimeout(() => {
      toast.success('Table booked successfully! Confirmation SMS/Email sent.');
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
      <div className="flex flex-col md:flex-row gap-0 bg-[var(--color-surface-dark)] rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-gold-500)]/20 relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        
        {/* Left column - Content */}
        <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10 border-r border-gray-800">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--color-gold-500)]/10 text-[var(--color-gold-400)] border border-[var(--color-gold-500)]/30 rounded-full text-sm font-semibold mb-8 w-fit tracking-wide">
            <CalendarDays className="w-4 h-4" />
            <span>Book Your Table</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 tracking-wide">
            Make a <span className="text-[var(--color-gold-400)]">Reservation</span>
          </h1>
          
          <p className="text-gray-400 text-lg mb-10 leading-relaxed font-light">
            Ensure you have the perfect spot for your next meal. Fill out the form, and we'll send you an instant confirmation via SMS and Email.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 tracking-wide">First Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3.5 bg-black/40 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--color-gold-500)] focus:border-[var(--color-gold-500)] transition-all placeholder:text-gray-600 font-light"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 tracking-wide">Last Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3.5 bg-black/40 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--color-gold-500)] focus:border-[var(--color-gold-500)] transition-all placeholder:text-gray-600 font-light"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 tracking-wide">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  className="w-full px-4 py-3.5 bg-black/40 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--color-gold-500)] focus:border-[var(--color-gold-500)] transition-all placeholder:text-gray-600 font-light"
                  placeholder="+92 3XX XXXXXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 tracking-wide">Email</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-3.5 bg-black/40 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--color-gold-500)] focus:border-[var(--color-gold-500)] transition-all placeholder:text-gray-600 font-light"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="h-px bg-[var(--color-gold-500)]/20 my-8"></div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-[var(--color-gold-400)]" /> Date
                </label>
                <input 
                  type="date" 
                  required
                  className="w-full px-4 py-3.5 bg-black/40 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--color-gold-500)] focus:border-[var(--color-gold-500)] transition-all font-light [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[var(--color-gold-400)]" /> Time
                </label>
                <input 
                  type="time" 
                  required
                  className="w-full px-4 py-3.5 bg-black/40 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--color-gold-500)] focus:border-[var(--color-gold-500)] transition-all font-light [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4 text-[var(--color-gold-400)]" /> Guests
                </label>
                <select 
                  required
                  className="w-full px-4 py-3.5 bg-black/40 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:outline-none focus:ring-1 focus:ring-[var(--color-gold-500)] focus:border-[var(--color-gold-500)] transition-all font-light appearance-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                    <option key={num} value={num} className="bg-[var(--color-surface-dark)] text-white">{num} {num === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-10 flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[var(--color-gold-600)] via-[var(--color-gold-400)] to-[var(--color-gold-600)] hover:brightness-110 text-gray-900 shadow-[0_0_15px_rgba(212,175,55,0.2)] rounded-xl font-bold text-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
              {!isSubmitting && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>
        </div>

        {/* Right column - Image */}
        <div className="hidden md:block w-1/2 relative bg-black">
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-dark)] via-transparent to-[var(--color-surface-dark)] z-10 mix-blend-multiply opacity-80"></div>
          <img 
            src="https://images.unsplash.com/photo-1544148103-0773bf10d330?w=1000&q=80" 
            alt="Reserved Table" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-12 z-20">
            <div className="text-white relative">
              <div className="w-16 h-1 bg-[var(--color-gold-500)] mb-6 rounded-full"></div>
              <h3 className="text-3xl font-serif font-bold mb-4 tracking-wide text-[var(--color-gold-400)]">Premium Dining Experience</h3>
              <p className="text-gray-300 font-light leading-relaxed">Join us for an unforgettable culinary journey with authentic flavors and exceptional service in an elegant, modern setting.</p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
