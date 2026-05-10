import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ChevronLeft } from 'lucide-react';
import { ShopContext } from '../App';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useContext(ShopContext);
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-24 h-24 bg-delyraa-pink-50 rounded-full flex items-center justify-center text-delyraa-pink-300 mb-8 border border-delyraa-pink-100">
            <ShoppingBag size={48} />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4 font-playfair">Your cart is empty</h2>
          <p className="text-gray-500 mb-10 max-w-sm">Looks like you haven't added anything to your cart yet. Let's find something elegant for you!</p>
          <Link 
            to="/"
            className="btn-primary py-4 px-10 text-lg"
          >
            Start Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center space-x-4 mb-12">
        <Link to="/" className="p-3 bg-white text-gray-400 hover:text-delyraa-pink-500 hover:bg-delyraa-pink-50 rounded-2xl transition-all shadow-soft border border-gray-50">
          <ChevronLeft size={24} />
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 font-playfair">Shopping Cart</h1>
        <span className="text-gray-400 font-medium">({cartItems.length} items)</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items List */}
        <div className="flex-grow space-y-6">
          <AnimatePresence mode='popLayout'>
            {cartItems.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={item.id}
                className="bg-white rounded-[2rem] p-6 shadow-soft flex items-center gap-6 border border-delyraa-pink-50"
              >
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 bg-delyraa-cream-100 border border-gray-50">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                    onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1560343060-c142ba367798?auto=format&fit=crop&q=80&w=800'}
                  />
                </div>
                
                <div className="flex-grow space-y-1">
                  <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold">{item.brand}</p>
                  <p className="text-xl font-bold text-delyraa-pink-500 pt-2">
                    Rp {item.price.toLocaleString('id-ID')}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
                  <div className="flex items-center bg-delyraa-cream-100 rounded-xl p-1 border border-delyraa-pink-50">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-delyraa-pink-500 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-bold text-gray-700">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-delyraa-pink-500 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-3 text-gray-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:w-96">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-soft sticky top-32 space-y-8 border border-delyraa-pink-50">
            <h2 className="text-2xl font-bold text-gray-900 font-playfair">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="font-bold text-gray-800">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                <span className="text-green-500 font-bold uppercase text-xs">Calculated at next step</span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-delyraa-pink-500">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full btn-primary py-5 text-lg font-bold flex items-center justify-center space-x-2"
            >
              <span>Process to Checkout</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
