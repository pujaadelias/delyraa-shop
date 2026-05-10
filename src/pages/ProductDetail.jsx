import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, ChevronLeft, Minus, Plus, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { ShopContext } from '../App';
import ProductCard from '../components/ProductCard';
import { useParams, Link, Navigate } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, wishlistItems } = useContext(ShopContext);
  const [qty, setQty] = useState(1);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const isWishlisted = wishlistItems.some(item => item.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb / Back */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link 
          to="/"
          className="flex items-center text-gray-400 hover:text-delyraa-pink-500 transition-colors font-medium w-fit"
        >
          <ChevronLeft size={20} />
          <span>Back to Collection</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            <div className="rounded-[3rem] overflow-hidden bg-delyraa-cream-50 aspect-square shadow-soft border border-delyraa-pink-50">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1560343060-c142ba367798?auto=format&fit=crop&q=80&w=800'}
              />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 space-y-8"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-4 py-1.5 bg-delyraa-pink-100 text-delyraa-pink-500 rounded-full text-xs font-bold uppercase tracking-widest">
                  {product.brand}
                </span>
                <button 
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 rounded-full shadow-soft transition-all ${isWishlisted ? 'bg-delyraa-pink-400 text-white' : 'bg-white text-gray-400 hover:text-delyraa-pink-400'}`}
                >
                  <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className={i < Math.floor(product.rating) ? "fill-delyraa-pink-400 text-delyraa-pink-400" : "text-gray-200"} />
                  ))}
                </div>
                <span className="text-gray-400 font-medium">({product.rating} Rating)</span>
              </div>
              <p className="text-3xl font-playfair font-bold text-delyraa-pink-500">
                Rp {product.price.toLocaleString('id-ID')}
              </p>
            </div>

            <p className="text-gray-500 text-lg leading-relaxed">
              {product.description || "Experience the ultimate elegance and comfort with our premium product. Carefully crafted with high-quality materials to ensure durability and style."}
            </p>

            <div className="pt-6 border-t border-gray-100 space-y-8">
              <div className="flex items-center space-x-8">
                <div className="flex items-center bg-delyraa-cream-100 rounded-2xl p-1 border border-delyraa-pink-50">
                  <button 
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-delyraa-pink-500 transition-colors"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="w-12 text-center font-bold text-gray-800">{qty}</span>
                  <button 
                    onClick={() => setQty(qty + 1)}
                    className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-delyraa-pink-500 transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <div className="text-sm text-gray-400 font-medium">
                  Stock: <span className="text-gray-700 font-bold">{product.stock}</span> units available
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-delyraa-pink-400 hover:bg-delyraa-pink-500 text-white font-bold py-5 rounded-[2rem] shadow-soft-lg flex items-center justify-center space-x-3 transition-all active:scale-95"
                >
                  <ShoppingBag size={24} />
                  <span className="text-lg">Add to Cart</span>
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-delyraa-pink-50 rounded-full flex items-center justify-center text-delyraa-pink-400 border border-delyraa-pink-100">
                  <Truck size={20} />
                </div>
                <span className="text-xs font-bold text-gray-600">Free Shipping</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-delyraa-lavender-50 rounded-full flex items-center justify-center text-delyraa-lavender-400 border border-delyraa-lavender-100">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-xs font-bold text-gray-600">Secure Payment</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-delyraa-peach-50 rounded-full flex items-center justify-center text-delyraa-peach-400 border border-delyraa-peach-100">
                  <RotateCcw size={20} />
                </div>
                <span className="text-xs font-bold text-gray-600">Easy Returns</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 font-playfair">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
