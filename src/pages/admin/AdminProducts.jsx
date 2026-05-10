import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Filter, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Package,
  Eye,
  ArrowUpDown
} from 'lucide-react';
import productsData from '../../data/products.json';

const AdminProducts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState(Object.values(productsData).flat());

  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-playfair font-bold text-gray-800">Manajemen Produk</h2>
          <p className="text-gray-500 mt-1">Kelola katalog produk Delyraa Anda.</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-4 bg-delyraa-pink-400 text-white rounded-2xl font-bold shadow-soft hover:scale-105 active:scale-95 transition-all">
          <Plus size={20} />
          <span>Tambah Produk Baru</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-delyraa-pink-50 shadow-soft">
        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex items-center space-x-4 bg-delyraa-cream-50 px-4 py-3 rounded-2xl border border-delyraa-pink-100/50 w-full md:w-96">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari produk..." 
              className="bg-transparent border-none outline-none text-sm w-full font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button className="flex items-center space-x-2 px-4 py-3 bg-white border border-delyraa-pink-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-delyraa-pink-50 transition-all flex-grow md:flex-grow-0">
              <Filter size={16} />
              <span>Filter</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-3 bg-white border border-delyraa-pink-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-delyraa-pink-50 transition-all flex-grow md:flex-grow-0">
              <ArrowUpDown size={16} />
              <span>Urutkan</span>
            </button>
          </div>
        </div>

        {/* Products Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-50">
                <th className="pb-4 px-4 font-bold">Produk</th>
                <th className="pb-4 px-4 font-bold">Kategori</th>
                <th className="pb-4 px-4 font-bold">Harga</th>
                <th className="pb-4 px-4 font-bold">Stok</th>
                <th className="pb-4 px-4 font-bold">Rating</th>
                <th className="pb-4 px-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (
                <tr key={product.id} className="group hover:bg-delyraa-cream-50/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl overflow-hidden bg-delyraa-cream-100 flex-shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-gray-800">{product.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">SKU: DEL-{product.id}00</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 bg-delyraa-lavender-50 text-delyraa-lavender-500 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {product.category}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm font-bold text-gray-800">Rp {product.price.toLocaleString()}</p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${product.id % 3 === 0 ? 'bg-red-400' : 'bg-green-400'}`}></div>
                      <span className="text-sm font-medium text-gray-600">{25 + product.id * 3} unit</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center text-delyraa-pink-400">
                      <span className="text-sm font-bold mr-1">{product.rating}</span>
                      <Eye size={14} className="text-gray-300" />
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-delyraa-cream-50 text-delyraa-pink-400 rounded-xl hover:bg-delyraa-pink-400 hover:text-white transition-all shadow-sm">
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-2 bg-red-50 text-red-400 rounded-xl hover:bg-red-400 hover:text-white transition-all shadow-sm"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button className="p-2 text-gray-300 hover:text-gray-600">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-10 gap-4">
          <p className="text-sm text-gray-400 font-medium">Menampilkan 1-10 dari {products.length} produk</p>
          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-xl border border-delyraa-pink-100 text-gray-400 hover:bg-delyraa-pink-50 transition-colors disabled:opacity-50" disabled>
              <ChevronLeft size={20} />
            </button>
            {[1, 2, 3].map(page => (
              <button 
                key={page} 
                className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${page === 1 ? 'bg-delyraa-pink-400 text-white shadow-md' : 'text-gray-500 hover:bg-delyraa-pink-50'}`}
              >
                {page}
              </button>
            ))}
            <button className="p-2 rounded-xl border border-delyraa-pink-100 text-gray-400 hover:bg-delyraa-pink-50 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
