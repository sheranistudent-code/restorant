import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center relative z-10">
        <h2 className="text-3xl font-serif font-bold text-[var(--color-gold-400)] mb-4">Your cart is empty</h2>
        <p className="text-gray-400 mb-8 font-light">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/menu" className="inline-flex px-8 py-3 bg-gradient-to-r from-[var(--color-gold-600)] via-[var(--color-gold-400)] to-[var(--color-gold-600)] text-gray-900 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:brightness-110">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 relative z-10">
      <h1 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-gold-400)] mb-8 tracking-wide">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-grow space-y-4">
          {items.map(item => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center gap-4 bg-[var(--color-surface-dark)] p-5 rounded-2xl shadow-xl border border-gray-800">
              <div className="flex-grow min-w-0 w-full sm:w-auto text-center sm:text-left">
                <h3 className="text-lg font-serif font-medium text-white truncate">{item.name}</h3>
                <p className="text-[var(--color-gold-400)] font-medium">Rs {item.price}</p>
              </div>
              
              <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                <div className="flex items-center gap-3 bg-black/40 rounded-xl p-1 border border-gray-800">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium text-white">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="w-24 text-right font-bold text-white shrink-0">
                  Rs {item.price * item.quantity}
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-2.5 text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-xl transition-colors ml-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-80">
          <div className="bg-[var(--color-surface-dark)] p-8 rounded-3xl shadow-2xl border border-gray-800 sticky top-28 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
            <h2 className="text-xl font-serif font-bold text-white mb-6 relative z-10">Order Summary</h2>
            
            <div className="space-y-4 mb-8 relative z-10">
              <div className="flex justify-between text-gray-400 font-light">
                <span>Subtotal</span>
                <span className="text-white">Rs {totalPrice}</span>
              </div>
              <div className="flex justify-between text-gray-400 font-light">
                <span>Delivery Fee</span>
                <span className="text-white">Rs 200</span>
              </div>
              <div className="h-px bg-gray-800 my-4" />
              <div className="flex justify-between text-lg font-bold text-white">
                <span>Total</span>
                <span className="text-[var(--color-gold-400)]">Rs {totalPrice + 200}</span>
              </div>
            </div>

            <Link 
              to="/checkout"
              className="block w-full py-4 bg-gradient-to-r from-[var(--color-gold-600)] via-[var(--color-gold-400)] to-[var(--color-gold-600)] hover:brightness-110 text-gray-900 text-center rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(212,175,55,0.15)] relative z-10"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
