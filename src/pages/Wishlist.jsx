import { useContext } from 'react';
import { ShopContext } from '../App';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Wishlist = () => {
  const { wishlistItems, toggleWishlist, addToCart } = useContext(ShopContext);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-4">My Wishlist</h1>
        <p className="text-gray-500">Keep track of the beauty products you love.</p>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="bg-white rounded-[3rem] p-16 text-center shadow-soft border border-delyraa-pink-50">
          <div className="w-24 h-24 bg-delyraa-pink-50 rounded-full flex items-center justify-center mx-auto mb-8 text-delyraa-pink-400">
            <Heart size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Wishlist Anda Kosong</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Sepertinya Anda belum menambahkan produk favorit. Jelajahi koleksi kami dan temukan sesuatu yang spesial!
          </p>
          <a href="/" className="inline-flex items-center space-x-2 btn-primary px-10">
            <span>Mulai Belanja</span>
            <ArrowRight size={20} />
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {wishlistItems.map((product) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group bg-white rounded-[2.5rem] overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-500 border border-delyraa-pink-50/50"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <button 
                      onClick={() => toggleWishlist(product)}
                      className="p-3 bg-white/80 backdrop-blur-md rounded-full text-red-500 shadow-soft hover:bg-white transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-delyraa-pink-400 bg-delyraa-pink-50 px-3 py-1 rounded-full">
                      {product.category}
                    </span>
                    <span className="text-sm font-bold text-gray-900">Rp {product.price.toLocaleString()}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-6 line-clamp-1">{product.name}</h3>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full flex items-center justify-center space-x-2 py-4 bg-delyraa-pink-50 text-delyraa-pink-500 rounded-2xl font-bold hover:bg-delyraa-pink-400 hover:text-white transition-all duration-300"
                  >
                    <ShoppingBag size={18} />
                    <span>Tambah ke Keranjang</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
