import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, CreditCard, Truck, ShieldCheck, CheckCircle2, Plus } from 'lucide-react';
import { ShopContext } from '../App';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, clearCart } = useContext(ShopContext);
  const { user } = useAuth();
  const [isOrdered, setIsOrdered] = useState(false);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: user?.name ? user.name.split(' ')[0] : '',
    lastName: user?.name ? user.name.split(' ').slice(1).join(' ') : '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.address?.includes('Cirebon') ? 'Cirebon' : '',
    postalCode: ''
  });

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = 15000;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsOrdered(true);
    clearCart();
  };

  const handleNewAddress = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: ''
    });
  };

  if (isOrdered) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[3rem] shadow-soft border border-delyraa-pink-50"
        >
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-white shadow-soft">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4 font-playfair">Order Placed Successfully!</h2>
          <p className="text-gray-500 mb-10">Thank you for shopping with Delyraa. Your order #DL-98231 is being processed and will be delivered soon.</p>
          <Link 
            to="/"
            className="btn-primary px-10 py-4 inline-flex items-center"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center space-x-4 mb-12">
        <Link to="/cart" className="p-3 bg-white text-gray-400 hover:text-delyraa-pink-500 hover:bg-delyraa-pink-50 rounded-2xl transition-all shadow-soft border border-gray-50">
          <ChevronLeft size={24} />
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 font-playfair">Checkout</h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="flex flex-col lg:flex-row gap-12">
        {/* Left Side: Shipping & Payment */}
        <div className="flex-grow space-y-8">
          
          {/* Shipping Address */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-soft border border-delyraa-pink-50 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <Truck className="text-delyraa-pink-400" size={24} />
                <h2 className="text-xl font-bold text-gray-900">Shipping Information</h2>
              </div>
              <button 
                type="button"
                onClick={handleNewAddress}
                className="flex items-center space-x-2 text-xs font-bold text-delyraa-pink-500 bg-delyraa-pink-50 px-4 py-2 rounded-full hover:bg-delyraa-pink-100 transition-colors"
              >
                <Plus size={14} />
                <span>Add New Address</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" placeholder="First Name" required 
                value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})}
                className="p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all" 
              />
              <input 
                type="text" placeholder="Last Name" required 
                value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})}
                className="p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all" 
              />
            </div>
            <input 
              type="email" placeholder="Email Address" required 
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all" 
            />
            <input 
              type="text" placeholder="Phone Number" required 
              value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
              className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all" 
            />
            <input 
              type="text" placeholder="Detailed Address" required 
              value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
              className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all" 
            />
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" placeholder="City" required 
                value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}
                className="p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all" 
              />
              <input 
                type="text" placeholder="Postal Code" required 
                value={formData.postalCode} onChange={e => setFormData({...formData, postalCode: e.target.value})}
                className="p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all" 
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-soft border border-delyraa-pink-50 space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <CreditCard className="text-delyraa-pink-400" size={24} />
              <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
            </div>
            <div className="space-y-3">
              {['Credit Card', 'Bank Transfer', 'E-Wallet (OVO/Dana)'].map((method, idx) => (
                <label key={method} className="flex items-center p-4 rounded-2xl border border-gray-100 cursor-pointer hover:bg-delyraa-pink-50 transition-colors group">
                  <input type="radio" name="payment" defaultChecked={idx === 0} className="w-5 h-5 accent-delyraa-pink-400" />
                  <span className="ml-4 font-bold text-gray-700 group-hover:text-delyraa-pink-500 transition-colors">{method}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Order Summary */}
        <div className="lg:w-96">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-soft border border-delyraa-pink-50 sticky top-32 space-y-8">
            <h2 className="text-2xl font-bold text-gray-900 font-playfair text-center">Your Order</h2>
            
            {/* Compact Product List */}
            <div className="max-h-60 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-delyraa-cream-100 flex-shrink-0 overflow-hidden border border-gray-50">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1560343060-c142ba367798?auto=format&fit=crop&q=80&w=800'} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800 line-clamp-1">{item.name}</p>
                      <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-gray-700">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-6 border-t border-gray-100">
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Subtotal</span>
                <span className="font-bold text-gray-800">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Shipping Fee</span>
                <span className="font-bold text-gray-800">Rp {shipping.toLocaleString('id-ID')}</span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-delyraa-pink-500">Rp {total.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-[10px] text-gray-400 bg-delyraa-cream-50 p-3 rounded-2xl border border-delyraa-pink-50">
              <ShieldCheck size={16} className="text-green-400" />
              <span>Your data is protected with SSL encryption</span>
            </div>

            <button 
              type="submit"
              className="w-full btn-primary py-5 text-lg font-bold shadow-soft-lg active:scale-95 transition-transform"
            >
              Place Order Now
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
