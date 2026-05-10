import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Sparkles, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    setTimeout(() => {
      const result = login(email, password);
      if (result.success) {
        if (email.toLowerCase() === 'admin@delyraa.com') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      } else {
        setError('Email atau password salah.');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleDemo = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  };

  return (
    <div className="min-h-screen bg-delyraa-cream-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-delyraa-pink-100 rounded-full blur-3xl opacity-50 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-delyraa-lavender-100 rounded-full blur-3xl opacity-50 -ml-20 -mb-20"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white rounded-[3rem] p-10 md:p-12 shadow-soft border border-delyraa-pink-50">
          <div className="text-center mb-10">
            <Link to="/" className="inline-block mb-8 group">
              <div className="w-20 h-20 bg-delyraa-pink-50 rounded-full flex items-center justify-center mx-auto mb-4 text-delyraa-pink-400 group-hover:scale-110 transition-transform">
                <Sparkles size={40} />
              </div>
              <h2 className="text-3xl font-playfair font-bold text-gray-900">Delyraa</h2>
            </Link>
            <h3 className="text-xl font-bold text-gray-800">Welcome Back</h3>
            <p className="text-gray-400 mt-2">Sign in to your beauty haven</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 bg-red-50 text-red-500 rounded-2xl text-sm font-bold text-center">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-delyraa-pink-300 group-focus-within:text-delyraa-pink-500 transition-colors" size={20} />
              <input 
                type="email" 
                name="user_email_delyraa"
                placeholder="Email Address" 
                className="w-full pl-12 pr-4 py-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all"
                value={email} onChange={(e) => setEmail(e.target.value)}
                autoComplete="off"
                required
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-delyraa-pink-300 group-focus-within:text-delyraa-pink-500 transition-colors" size={20} />
              <input 
                type="password" 
                name="user_password_delyraa"
                placeholder="Password" 
                className="w-full pl-12 pr-4 py-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200 transition-all"
                value={password} onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
              <a href="#" className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-delyraa-pink-400 hover:underline">Forgot?</a>
            </div>

            <button 
              type="submit" disabled={isLoading}
              className="w-full btn-primary py-5 text-lg shadow-soft-lg disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-400 text-sm font-medium">
              Don't have an account? {' '}
              <Link to="/register" className="text-delyraa-pink-500 font-bold hover:underline">Create One</Link>
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center space-x-6 border-t border-gray-50 pt-8">
            <button 
              onClick={() => handleDemo('user@example.com', 'user123')} 
              className="flex items-center space-x-2 text-xs font-bold text-gray-400 hover:text-delyraa-pink-400 transition-colors"
            >
              <User size={14} />
              <span>Demo User</span>
            </button>
            <button 
              onClick={() => handleDemo('admin@delyraa.com', 'admin123')} 
              className="flex items-center space-x-2 text-xs font-bold text-gray-400 hover:text-delyraa-pink-400 transition-colors"
            >
              <ShieldCheck size={14} />
              <span>Demo Admin</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
