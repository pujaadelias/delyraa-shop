import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, MapPin, ChevronLeft, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import MapPicker from '../components/MapPicker';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    location: { lat: -6.200000, lng: 106.816666 }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    register(formData);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-delyraa-cream-50 flex items-center justify-center p-6 py-20 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-delyraa-pink-100 rounded-full blur-3xl opacity-50 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-delyraa-lavender-100 rounded-full blur-3xl opacity-50 -ml-20 -mb-20"></div>

      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center gap-16 relative z-10">
        
        {/* Left Side: Branding/Promo */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 hidden lg:block"
        >
          <h1 className="text-6xl font-bold text-gray-900 mb-6 font-playfair leading-tight">Join the <br /><span className="text-delyraa-pink-400">Delyraa Circle</span></h1>
          <p className="text-xl text-gray-500 mb-10 leading-relaxed max-w-md">Experience personalized beauty and luxury care delivered precisely to your doorstep.</p>
          <div className="relative group">
            <div className="absolute -inset-4 bg-delyraa-pink-100 rounded-[4rem] blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <img 
              src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800" 
              alt="Branding" 
              className="relative rounded-[3rem] shadow-soft-lg w-full max-w-sm rotate-2 group-hover:rotate-0 transition-transform duration-700"
            />
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 w-full max-w-2xl bg-white rounded-[3rem] p-8 md:p-12 shadow-soft border border-delyraa-pink-50"
        >
          <Link to="/login" className="flex items-center text-gray-400 hover:text-delyraa-pink-400 mb-8 transition-colors font-bold text-sm">
            <ChevronLeft size={18} />
            <span>Back to Login</span>
          </Link>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
          <p className="text-gray-400 mb-10">Start your elegant journey today.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-delyraa-pink-300 group-focus-within:text-delyraa-pink-500 transition-colors" size={20} />
                  <input 
                    type="text" required placeholder="Jane Doe"
                    className="w-full pl-12 pr-4 py-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all"
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-delyraa-pink-300 group-focus-within:text-delyraa-pink-500 transition-colors" size={20} />
                  <input 
                    type="email" required placeholder="jane@example.com"
                    className="w-full pl-12 pr-4 py-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all"
                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-delyraa-pink-300 group-focus-within:text-delyraa-pink-500 transition-colors" size={20} />
                  <input 
                    type="password" required placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all"
                    value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Phone Number</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-delyraa-pink-300 group-focus-within:text-delyraa-pink-500 transition-colors" size={20} />
                  <input 
                    type="tel" required placeholder="0812..."
                    className="w-full pl-12 pr-4 py-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all"
                    value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Full Address</label>
              <div className="relative group">
                <MapPin className="absolute left-4 top-4 text-delyraa-pink-300 group-focus-within:text-delyraa-pink-500 transition-colors" size={20} />
                <textarea 
                  required placeholder="Street name, Building, Floor..."
                  className="w-full pl-12 pr-4 py-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 h-24 transition-all"
                  value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Pin House Location</label>
              <MapPicker onLocationSelect={(loc) => setFormData({...formData, location: loc})} />
            </div>

            <button 
              type="submit"
              className="w-full btn-primary py-5 text-lg font-bold flex items-center justify-center space-x-2 shadow-soft-lg"
            >
              <span>Create Account</span>
              <ArrowRight size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
