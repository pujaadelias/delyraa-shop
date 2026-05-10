import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, SlidersHorizontal, X, Filter, Sparkles, ShoppingBag } from 'lucide-react';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(500000);
  const [isLoading, setIsLoading] = useState(true);

  // Flatten all products from categories
  const allProducts = useMemo(() => Object.values(productsData).flat(), []);

  const categories = [
    'All', 'Fashion', 'Makeup', 'Skincare', 'Menstruation', 'Haircare', 'Bodycare', 'Daily Essentials'
  ];

  // Simulated Loading Effect
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, maxPrice]);

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const normalizedCategory = product.category.toLowerCase().replace('_', ' ');
      const matchesCategory = selectedCategory === 'All' || normalizedCategory === selectedCategory.toLowerCase();
      const matchesPrice = product.price <= maxPrice;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [allProducts, searchQuery, selectedCategory, maxPrice]);

  return (
    <div className="overflow-hidden pb-32">
      
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(248,113,145,0.08),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(224,215,255,0.08),transparent_50%)] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col lg:flex-row items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-delyraa-pink-50 text-delyraa-pink-500 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-8 shadow-sm"
            >
              <Sparkles size={14} />
              <span>Elevated Beauty Experience</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-bold text-gray-900 leading-[0.95] mb-8">
              True Elegance <br /> 
              <span className="gradient-text italic font-playfair font-normal">Begins Here</span>
            </h1>
            
            <p className="text-xl text-gray-500 mb-12 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
              Curating the world's most sophisticated feminine essentials. Designed for the modern woman who values luxury and authenticity.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <button 
                onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary group"
              >
                <span className="text-lg">Shop Collection</span>
                <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
              </button>
              <div className="flex -space-x-4">
                {[1,2,3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-white bg-delyraa-pink-50 flex items-center justify-center text-delyraa-pink-500 text-[10px] font-bold shadow-sm">
                  12k+
                </div>
                <div className="ml-4 flex flex-col justify-center text-left">
                  <p className="text-xs font-black text-gray-900">Happy Members</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Global Community</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex-1 mt-20 lg:mt-0 relative"
          >
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -30, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -top-12 -right-12 w-48 h-48 bg-delyraa-lavender-100/50 rounded-full blur-3xl z-0"
            />
            <motion.div 
              animate={{ y: [0, 40, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-12 -left-12 w-64 h-64 bg-delyraa-pink-100/30 rounded-full blur-3xl z-0"
            />
            
            <div className="relative z-10 group">
              <div className="rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white/50 backdrop-blur-md transform rotate-2 group-hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1000" 
                  alt="Premium Collection" 
                  className="w-full h-auto scale-110 group-hover:scale-100 transition-transform duration-1000"
                />
              </div>
              
              {/* Floating Card */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-10 -right-8 glass-card p-6 shadow-soft-lg flex items-center space-x-4 animate-float"
              >
                <div className="w-14 h-14 bg-delyraa-pink-400 rounded-2xl flex items-center justify-center text-white shadow-soft">
                  <ShoppingBag size={28} />
                </div>
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Trending Now</p>
                  <p className="text-xl font-bold text-gray-900">Glow Ritual Kit</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modern Filter Section */}
      <section id="collections" className="py-20 z-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 lg:p-12 shadow-soft-lg flex flex-col lg:flex-row gap-10 items-center justify-between">
            
            {/* Search */}
            <div className="relative w-full lg:max-w-md group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-delyraa-pink-400 group-focus-within:scale-110 transition-transform" size={22} />
              <input 
                type="text"
                placeholder="Search products, brands, essentials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-16 pr-6 py-5 rounded-3xl bg-delyraa-cream-100 border-transparent focus:bg-white focus:ring-4 focus:ring-delyraa-pink-100 transition-all text-gray-800 font-medium text-lg placeholder:text-gray-300 shadow-inner"
              />
            </div>

            {/* Price Slider */}
            <div className="w-full lg:w-72 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Budget Range</span>
                <span className="text-sm font-bold text-delyraa-pink-500 bg-delyraa-pink-50 px-3 py-1 rounded-full">Rp {maxPrice.toLocaleString()}</span>
              </div>
              <input 
                type="range" min="0" max="500000" step="10000"
                value={maxPrice} onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full h-2 bg-delyraa-pink-100 rounded-full appearance-none cursor-pointer accent-delyraa-pink-400"
              />
            </div>
          </div>

          {/* Categories Tab-style */}
          <div className="mt-12 flex items-center space-x-3 overflow-x-auto pb-4 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3.5 rounded-2xl text-sm font-black uppercase tracking-widest transition-all whitespace-nowrap border-2 ${
                  selectedCategory === cat 
                  ? 'bg-delyraa-pink-400 text-white border-delyraa-pink-400 shadow-md scale-105' 
                  : 'bg-white text-gray-400 border-gray-50 hover:border-delyraa-pink-200 hover:text-delyraa-pink-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Product Grid */}
      <section id="best-sellers" className="py-20 bg-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-1.5 bg-delyraa-pink-400 rounded-full"></div>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-delyraa-pink-400">Curated For You</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                {selectedCategory === 'All' ? 'Everything Elegant' : `Best of ${selectedCategory}`}
              </h2>
            </div>
            <div className="flex items-center space-x-4 bg-white p-2 rounded-2xl shadow-soft">
              <button className="p-3 bg-delyraa-pink-400 text-white rounded-xl shadow-md"><LayoutGrid size={20} /></button>
              <button className="p-3 text-gray-400 hover:bg-gray-50 rounded-xl transition-colors"><Filter size={20} /></button>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
              {[...Array(8)].map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : (
            <>
              {filteredProducts.length > 0 ? (
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        key={product.id}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-32 flex flex-col items-center justify-center text-center">
                  <div className="w-40 h-40 bg-delyraa-pink-50 rounded-[3rem] flex items-center justify-center mb-10 transform -rotate-6">
                    <Search size={64} className="text-delyraa-pink-300" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">No matching gems found</h3>
                  <p className="text-gray-500 max-w-sm text-lg">Try adjusting your filters or search terms to find your perfect match.</p>
                </motion.div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Luxury Brand Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[4rem] overflow-hidden bg-gray-900 p-16 md:p-24 text-center">
            <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=2000')] bg-cover"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-delyraa-pink-900/60 via-gray-900 to-black/80"></div>
            
            <div className="relative z-10 space-y-10">
              <h2 className="text-5xl md:text-7xl font-bold text-white max-w-3xl mx-auto leading-tight font-playfair">
                Ready to elevate your <br /> <span className="text-delyraa-pink-300 italic">skincare ritual?</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-xl mx-auto">
                Join our members list and get exclusive early access to our seasonal collections and limited edition drops.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <input type="email" placeholder="Email Address" className="w-full sm:w-80 px-8 py-5 rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-md focus:bg-white focus:text-gray-900 transition-all outline-none" />
                <button className="w-full sm:w-auto px-10 py-5 bg-white text-gray-900 rounded-full font-black uppercase tracking-widest hover:bg-delyraa-pink-400 hover:text-white transition-all">Join Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

// Reusable icon for grid view
const LayoutGrid = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" />
  </svg>
);

export default Home;
