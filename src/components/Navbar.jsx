import React, { useState, useContext } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X, LogOut, Home as HomeIcon, LayoutGrid, ChevronRight, Package, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShopContext } from '../App';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems, wishlistItems } = useContext(ShopContext);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/#collections' },
    { name: 'Best Sellers', path: '/#best-sellers' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMenuOpen(false);
  };

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id.replace('/#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(id);
    }
  };

  return (
    <>
      {/* Desktop/Main Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex justify-between items-center">
            
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-delyraa-pink-400 p-2 transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center group">
              <span className="font-playfair text-3xl font-bold tracking-tighter text-delyraa-pink-500 group-hover:scale-105 transition-transform duration-300">
                Delyraa
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-12 items-center">
              {navLinks.map((link) => (
                link.path.startsWith('/#') ? (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.path)}
                    className="nav-link"
                  >
                    {link.name}
                  </button>
                ) : (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {link.name}
                  </NavLink>
                )
              ))}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-2 md:space-x-5">
              <button 
                onClick={() => navigate('/')}
                className="p-2.5 text-gray-400 hover:text-delyraa-pink-400 hover:bg-delyraa-pink-50 rounded-full transition-all"
              >
                <Search size={22} />
              </button>
              
              <Link to="/wishlist" className="hidden sm:block p-2.5 text-gray-400 hover:text-delyraa-pink-400 hover:bg-delyraa-pink-50 rounded-full transition-all relative">
                <Heart size={22} />
                {wishlistItems.length > 0 && (
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-delyraa-pink-400 rounded-full border-2 border-white"></span>
                )}
              </Link>

              <Link 
                to="/cart"
                className="p-2.5 text-gray-400 hover:text-delyraa-pink-400 hover:bg-delyraa-pink-50 rounded-full transition-all relative group"
              >
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 right-1 bg-delyraa-pink-400 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-md border-2 border-white group-hover:animate-bounce"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </Link>

              {user ? (
                <div className="relative group">
                  <button 
                    className="flex items-center space-x-2 bg-white/50 backdrop-blur-md text-delyraa-pink-500 px-4 py-2 rounded-full hover:bg-delyraa-pink-400 hover:text-white transition-all border border-delyraa-pink-100 shadow-sm"
                  >
                    <div className="w-7 h-7 bg-delyraa-pink-400 text-white rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest hidden xl:block">Account</span>
                  </button>
                  
                  {/* Dropdown */}
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-soft-lg border border-delyraa-pink-50 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[60]">
                    <Link to="/profile" className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-600 hover:bg-delyraa-pink-50 hover:text-delyraa-pink-500 transition-colors">
                      <User size={16} />
                      <span>Profile</span>
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin/dashboard" className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-600 hover:bg-delyraa-pink-50 hover:text-delyraa-pink-500 transition-colors">
                        <ShoppingBag size={16} />
                        <span>Admin Panel</span>
                      </Link>
                    )}
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-3 px-4 py-3 text-sm text-red-400 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              ) : (
                <Link 
                  to="/login"
                  className="hidden sm:flex items-center space-x-2 bg-delyraa-pink-400 text-white px-7 py-2.5 rounded-full hover:bg-delyraa-pink-500 transition-all shadow-soft hover:shadow-soft-lg active:scale-95"
                >
                  <User size={18} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-[60]"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-white z-[70] shadow-2xl p-8 flex flex-col"
              >
                <div className="flex justify-between items-center mb-12">
                  <span className="font-playfair text-3xl font-bold text-delyraa-pink-500">Delyraa</span>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 text-gray-400"><X size={24} /></button>
                </div>
                
                <div className="space-y-2 flex-grow">
                  {navLinks.map((link) => (
                    link.path.startsWith('/#') ? (
                      <button
                        key={link.name}
                        onClick={() => scrollToSection(link.path)}
                        className="w-full text-left p-4 rounded-2xl text-lg font-bold text-gray-700 hover:bg-delyraa-pink-50 hover:text-delyraa-pink-500 transition-all flex items-center justify-between"
                      >
                        <span>{link.name}</span>
                        <ChevronRight size={18} className="text-gray-300" />
                      </button>
                    ) : (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsMenuOpen(false)}
                        className="w-full text-left p-4 rounded-2xl text-lg font-bold text-gray-700 hover:bg-delyraa-pink-50 hover:text-delyraa-pink-500 transition-all flex items-center justify-between"
                      >
                        <span>{link.name}</span>
                        <ChevronRight size={18} className="text-gray-300" />
                      </Link>
                    )
                  ))}
                  <Link
                    to="/wishlist"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-left p-4 rounded-2xl text-lg font-bold text-gray-700 hover:bg-delyraa-pink-50 hover:text-delyraa-pink-500 transition-all flex items-center justify-between"
                  >
                    <span>Wishlist</span>
                    <ChevronRight size={18} className="text-gray-300" />
                  </Link>
                </div>

                <div className="pt-8 border-t border-gray-100">
                  {user ? (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4 p-4 bg-delyraa-pink-50 rounded-2xl">
                        <div className="w-12 h-12 bg-delyraa-pink-400 text-white rounded-full flex items-center justify-center text-xl font-bold border-2 border-white shadow-sm">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">{user.role}</p>
                        </div>
                      </div>
                      <button onClick={handleLogout} className="w-full flex items-center justify-center space-x-2 text-red-400 font-bold p-4 hover:bg-red-50 rounded-2xl transition-all">
                        <LogOut size={20} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  ) : (
                    <Link to="/login" onClick={() => setIsMenuOpen(false)} className="w-full btn-primary">
                      <User size={20} />
                      <span>Sign In</span>
                    </Link>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
        <div className="bg-white/80 backdrop-blur-2xl border border-white/40 shadow-soft-lg rounded-[2.5rem] p-3 flex items-center justify-between">
          <NavLink 
            to="/"
            className={({ isActive }) => `p-4 rounded-full transition-all ${isActive ? 'bg-delyraa-pink-400 text-white shadow-md scale-110' : 'text-gray-400 hover:text-delyraa-pink-400'}`}
          >
            <HomeIcon size={22} />
          </NavLink>
          <button 
            onClick={() => scrollToSection('/#collections')}
            className="p-4 rounded-full transition-all text-gray-400 hover:text-delyraa-pink-400"
          >
            <LayoutGrid size={22} />
          </button>
          <NavLink 
            to="/cart"
            className={({ isActive }) => `p-4 rounded-full transition-all relative ${isActive ? 'bg-delyraa-pink-400 text-white shadow-md scale-110' : 'text-gray-400 hover:text-delyraa-pink-400'}`}
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute top-2 right-2 w-5 h-5 bg-delyraa-pink-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </NavLink>
          <NavLink 
            to={user ? "/profile" : "/login"}
            className={({ isActive }) => `p-4 rounded-full transition-all ${isActive ? 'bg-delyraa-pink-400 text-white shadow-md scale-110' : 'text-gray-400 hover:text-delyraa-pink-400'}`}
          >
            <User size={22} />
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;

