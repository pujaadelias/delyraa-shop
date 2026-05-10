import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Sparkles } from 'lucide-react';
import { ShopContext } from '../App';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlistItems } = useContext(ShopContext);
  
  const isWishlisted = wishlistItems.some(item => item.id === product.id);

  const handleImageError = (e) => {
    e.target.src = `https://images.unsplash.com/photo-1560343060-c142ba367798?auto=format&fit=crop&q=80&w=800`; // Fallback image
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      className="group bg-white/40 backdrop-blur-md rounded-[3rem] p-4 shadow-soft hover:shadow-soft-lg transition-all duration-700 border border-white/50 hover:border-delyraa-pink-100 h-full flex flex-col relative"
    >
      {/* Premium Badge */}
      {product.rating > 4.8 && (
        <div className="absolute top-8 left-8 z-20 bg-white/90 backdrop-blur py-1.5 px-4 rounded-full shadow-soft flex items-center space-x-2 border border-delyraa-pink-50">
          <Sparkles size={12} className="text-delyraa-pink-400" />
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-700">Premium</span>
        </div>
      )}

      {/* Product Image Section */}
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] mb-6 bg-delyraa-cream flex-shrink-0 cursor-pointer shadow-inner block">
        <img 
          src={product.image} 
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Wishlist Button */}
        <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0 z-10">
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-soft hover:scale-110 transition-all ${
              isWishlisted ? 'bg-delyraa-pink-400 text-white' : 'bg-white/90 backdrop-blur text-gray-600 hover:text-delyraa-pink-400'
            }`}
          >
            <Heart size={22} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>
        
        {/* Add to Cart Overlay */}
        <div className="absolute bottom-4 inset-x-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 z-10">
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-full bg-gray-900/90 backdrop-blur text-white font-black uppercase tracking-widest text-xs py-4 rounded-2xl shadow-soft flex items-center justify-center space-x-3 transition-all hover:bg-delyraa-pink-400"
          >
            <ShoppingBag size={18} />
            <span>Add to Bag</span>
          </button>
        </div>
      </Link>

      {/* Product Details Section */}
      <Link to={`/product/${product.id}`} className="px-3 flex flex-col flex-grow cursor-pointer">
        {/* Rating */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-delyraa-pink-400 text-delyraa-pink-400" : "text-gray-200"} />
            ))}
            <span className="text-[10px] text-gray-400 ml-1 font-bold">({product.rating})</span>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{product.category}</span>
        </div>
        
        {/* Name */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-delyraa-pink-500 transition-colors line-clamp-1">
          {product.name}
        </h3>
        
        {/* Brand */}
        <p className="text-[10px] text-gray-400 mb-6 uppercase tracking-[0.2em] font-black">{product.brand}</p>
        
        {/* Price & Stock */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-2xl font-playfair font-bold text-gray-900">
            <span className="text-sm font-bold text-delyraa-pink-400 mr-1">Rp</span> 
            {product.price.toLocaleString('id-ID')}
          </p>
          <div className="flex flex-col items-end">
            <div className={`w-2 h-2 rounded-full mb-1 ${product.stock > 10 ? 'bg-green-400' : 'bg-red-400 animate-pulse'}`}></div>
            <span className="text-[10px] font-black uppercase tracking-tighter text-gray-400">{product.stock} Left</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
